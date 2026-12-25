import Image from "next/image";

/** A scannable QR code on a white tile. Never resized by the image optimizer, so it stays sharp. */
export function ContactQr({ src, label }: { src: string; label: string }) {
  return (
    <Image
      src={src}
      alt={label}
      width={84}
      height={84}
      unoptimized
      className="size-[84px] shrink-0 rounded-[10px] bg-white object-contain transition-transform duration-300 hover:scale-105"
    />
  );
}
