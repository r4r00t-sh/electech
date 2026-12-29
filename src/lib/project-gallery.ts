import { readdirSync, readFileSync } from "fs";
import path from "path";

/**
 * Homepage Project Gallery. Each row reads every picture in its folder under
 * `public/images/project-gallery/`, sorted by file name.
 * A leading number sets the order and the rest becomes alt text, e.g.
 * `03-open-plan-office.jpg` → "Open plan office".
 */
const GALLERY_DIR = "images/project-gallery";
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Size = { width: number; height: number };

function exifRotated(buf: Buffer, start: number, end: number) {
  if (buf.toString("latin1", start, start + 6) !== "Exif\0\0") return false;
  const tiff = start + 6;
  if (tiff + 8 > end) return false;
  const le = buf.toString("latin1", tiff, tiff + 2) === "II";
  const u16 = (o: number) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
  const ifd =
    tiff + (le ? buf.readUInt32LE(tiff + 4) : buf.readUInt32BE(tiff + 4));
  if (ifd + 2 > end) return false;
  const count = u16(ifd);
  for (let i = 0; i < count; i++) {
    const entry = ifd + 2 + i * 12;
    if (entry + 12 > end) break;
    if (u16(entry) === 0x0112) {
      const orientation = u16(entry + 8);
      return orientation >= 5 && orientation <= 8;
    }
  }
  return false;
}

function jpegSize(buf: Buffer): Size | null {
  let offset = 2;
  let rotated = false;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) return null;
    const marker = buf[offset + 1];
    if (marker === 0xff) {
      offset++;
      continue;
    }
    const length = buf.readUInt16BE(offset + 2);
    if (marker === 0xe1 && !rotated) {
      rotated = exifRotated(
        buf,
        offset + 4,
        Math.min(buf.length, offset + 2 + length),
      );
    }
    const isSof =
      marker >= 0xc0 &&
      marker <= 0xcf &&
      ![0xc4, 0xc8, 0xcc].includes(marker);
    if (isSof) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return rotated ? { width: height, height: width } : { width, height };
    }
    offset += 2 + length;
  }
  return null;
}

function webpSize(buf: Buffer): Size | null {
  const chunk = buf.toString("latin1", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: buf.readUIntLE(24, 3) + 1,
      height: buf.readUIntLE(27, 3) + 1,
    };
  }
  if (chunk === "VP8 ") {
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

function imageSize(buf: Buffer): Size | null {
  if (buf.length < 32) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8) return jpegSize(buf);
  if (buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (
    buf.toString("latin1", 0, 4) === "RIFF" &&
    buf.toString("latin1", 8, 12) === "WEBP"
  ) {
    return webpSize(buf);
  }
  return null;
}

function altFromFileName(file: string, fallback: string) {
  const base = path.parse(file).name;
  const text = base
    .replace(/^\d+[\s._-]+/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  const generic =
    !/[a-z]{3}/i.test(text) ||
    /^(img|dsc|dscn|pxl|photo|image|whatsapp|screenshot|electech)\b/i.test(text);
  if (generic) return fallback;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function readRow(folder: string, label: string): GalleryImage[] {
  const dir = path.join(process.cwd(), "public", GALLERY_DIR, folder);
  let files: string[];
  try {
    files = readdirSync(dir);
  } catch {
    return [];
  }

  const images: GalleryImage[] = [];
  files
    .filter(
      (file) =>
        !file.startsWith(".") && EXTENSIONS.has(path.extname(file).toLowerCase()),
    )
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    .forEach((file) => {
      const size = imageSize(readFileSync(path.join(dir, file)));
      if (!size?.width || !size.height) {
        console.warn(`Project gallery: skipped unreadable image ${folder}/${file}`);
        return;
      }
      images.push({
        src: `/${GALLERY_DIR}/${folder}/${encodeURIComponent(file)}`,
        alt: altFromFileName(file, `${label} ${images.length + 1}`),
        ...size,
      });
    });
  return images;
}

/** Server-only: reads the gallery folders at build time. */
export function getProjectGallery() {
  return {
    commercial: readRow("commercial", "Commercial project photo"),
    residential: readRow("residential", "Residential project photo"),
  };
}
