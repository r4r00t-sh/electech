import clientsData from "../../data/clients.json";

export type ClientRelationship =
  | "direct customer"
  | "main contractor"
  | "project-associated"
  | "unknown";

export type ClientRecord = {
  name: string;
  slug: string;
  logo: string;
  logoType?: "svg" | "raster";
  width?: number;
  height?: number;
  logoSource?: string;
  lightLogo?: boolean;
  needsBetterLogo?: boolean;
  sector: string;
  sourceFile: string;
  order: number;
  featured: boolean;
  website?: string;
  storySlug?: string;
  approved: boolean;
  relationship: ClientRelationship;
};

export const clients = clientsData as ClientRecord[];

export const OTHER_SECTOR = "Other";

function showUnapprovedLogos() {
  const env = process.env.SHOW_UNAPPROVED_LOGOS;
  if (env === "true") return true;
  if (env === "false") return false;
  return process.env.NODE_ENV !== "production";
}

/** Quality logos only — SVG/WebP from official sources (`logoType` set). */
export function hasQualityLogo(client: ClientRecord) {
  return client.logoType === "svg" || client.logoType === "raster";
}

export function getVisibleClients() {
  const all = [...clients]
    .filter(hasQualityLogo)
    .sort((a, b) => a.order - b.order);
  if (showUnapprovedLogos()) return all;
  return all.filter((c) => c.approved);
}

export function getHiddenClientCount() {
  if (showUnapprovedLogos()) return 0;
  return clients.filter((c) => !c.approved).length;
}

export function getHiddenClientSectors(): string[] {
  if (showUnapprovedLogos()) return [];
  const sectors = new Set<string>();
  for (const c of clients) {
    if (!c.approved && c.sector && c.sector !== "[CLIENT TO PROVIDE]") {
      sectors.add(c.sector);
    }
  }
  return [...sectors].sort((a, b) => a.localeCompare(b));
}

export function getClientsSorted() {
  return getVisibleClients();
}

export function getFeaturedClients(limit = 12) {
  return getVisibleClients()
    .filter((c) => c.featured)
    .slice(0, limit);
}

export function getClientsByRelationship() {
  const groups: Record<ClientRelationship, ClientRecord[]> = {
    "direct customer": [],
    "main contractor": [],
    "project-associated": [],
    unknown: [],
  };
  for (const c of getVisibleClients()) {
    groups[c.relationship ?? "unknown"].push(c);
  }
  return groups;
}

export function getClientSectors(): string[] {
  const known = new Set<string>();
  for (const c of getVisibleClients()) {
    if (c.sector !== "[CLIENT TO PROVIDE]") known.add(c.sector);
  }
  return [...known].sort((a, b) => a.localeCompare(b));
}

export function clientDisplaySector(sector: string) {
  return sector === "[CLIENT TO PROVIDE]" ? OTHER_SECTOR : sector;
}

export function filterClientsBySector(sector: string | "All") {
  const all = getVisibleClients();
  if (sector === "All") return all;
  if (sector === OTHER_SECTOR) {
    return all.filter((c) => c.sector === "[CLIENT TO PROVIDE]");
  }
  return all.filter((c) => c.sector === sector);
}

/** Display size helpers — never request more than 2× CSS size for rasters. */
export function clientLogoDisplaySize(
  client: ClientRecord,
  maxCssHeight: number,
) {
  const srcW = client.width || 200;
  const srcH = client.height || 80;
  const cssH = maxCssHeight;
  const cssW = Math.round((srcW / srcH) * cssH);
  const imgW = Math.min(srcW, cssW * 2);
  const imgH = Math.min(srcH, cssH * 2);
  return { cssW, cssH, imgW, imgH };
}

export function getClientsNeedingPermission() {
  return clients.filter((c) => !c.approved);
}
