import Image from "next/image";
import type { ClientRecord } from "@/content/clients";
import { clientLogoDisplaySize } from "@/content/clients";
import { cn } from "@/lib/utils";

export function ClientLogo({
  client,
  maxHeight = 56,
  className,
}: {
  client: ClientRecord;
  maxHeight?: number;
  className?: string;
}) {
  const { cssH, imgW, imgH } = clientLogoDisplaySize(client, maxHeight);

  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center",
        className,
      )}
    >
      <Image
        src={client.logo}
        alt={client.name}
        width={imgW}
        height={imgH}
        className={cn(
          "h-auto w-auto max-h-full max-w-full object-contain transition duration-200",
          "grayscale group-hover:grayscale-0 group-focus-within:grayscale-0",
          "motion-reduce:grayscale-0",
        )}
        style={{ maxHeight: cssH }}
      />
    </div>
  );
}
