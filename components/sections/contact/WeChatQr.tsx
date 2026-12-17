import Image from "next/image";

type ContactQrProps = {
  src: string;
  label: string;
};

/** A scannable QR code on a white tile (cropped from the official WeChat / WhatsApp share cards). */
function ContactQr({ src, label }: ContactQrProps) {
  return (
    <Image
      src={src}
      alt={label}
      width={84}
      height={84}
      unoptimized
      className="size-[84px] shrink-0 rounded-[10px] bg-white transition-transform duration-300 hover:scale-105"
    />
  );
}

export function WeChatQr() {
  return <ContactQr src="/images/contact/wechat-qr.png" label="WeChat QR code" />;
}

export function WhatsAppQr() {
  return <ContactQr src="/images/contact/whatsapp-qr.png" label="WhatsApp QR code" />;
}
