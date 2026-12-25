import { getT } from "@/lib/i18n/server";
import Image from "next/image";
import { buttonStyles } from "@/components/ui/Button";
import { contactRows } from "@/lib/content/contact-page-content";
import { whatsappLink } from "@/lib/content/prefooter-content";
import { cn } from "@/lib/utils";
import type { ContactPageContent } from "@/types";
import { ContactQr } from "./ContactQr";

type DirectContactProps = {
  content: ContactPageContent["direct"];
  className?: string;
};

/** The dark "direct contact" card beside the enquiry form (Contact page, landing page 1). */
export async function DirectContact({ content, className }: DirectContactProps) {
  const t = await getT();
  const { name, role, photo, note, whatsapp, whatsappQr, wechatId, wechatQr, hours } = content;

  return (
    <aside
      id="direct-contact"
      aria-label={t("Direct contact")}
      className={cn(
        "flex flex-col justify-between gap-10 self-stretch rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] px-6 py-8 transition-colors duration-300 hover:border-white/[0.14] sm:px-9 sm:py-10 lg:w-[400px] lg:shrink-0",
        className,
      )}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-[14px]">
          {photo.src ? (
            <Image
              src={photo.src}
              alt={name}
              width={56}
              height={56}
              sizes="56px"
              className="size-14 shrink-0 rounded-full object-cover ring-1 ring-white/[0.16]"
            />
          ) : null}
          <div className="flex flex-col gap-0.5">
            <p className="text-[16px] font-medium leading-[1.5] text-white">{name}</p>
            <p className="text-[14px] leading-[1.45] text-body">{role}</p>
          </div>
        </div>

        {note ? <p className="text-[16px] font-light leading-[1.5] text-body">{note}</p> : null}

        <ul className="flex flex-col text-[14px] leading-[1.45]">
          {contactRows(content).map((row, index) => (
            <li
              key={index}
              className={
                index === 0
                  ? "flex justify-between gap-4 border-y border-white/[0.12] py-[14px]"
                  : "flex justify-between gap-4 border-b border-white/[0.12] py-[14px]"
              }
            >
              <span className="shrink-0 text-white">{t(row.label)}</span>
              <a
                href={row.href}
                className="min-w-0 text-right text-white decoration-accent/60 underline-offset-4 transition-colors wrap-anywhere hover:text-accent hover:underline"
              >
                {row.value}
              </a>
            </li>
          ))}
        </ul>

        {whatsapp ? (
          <a
            href={whatsappLink(whatsapp)}
            target="_blank"
            rel="noreferrer"
            className={buttonStyles({
              variant: "secondary",
              size: "md",
              className:
                "h-[46px] w-full rounded-lg border-white/[0.16] bg-white/[0.07] px-0 text-white hover:bg-white/[0.12]",
            })}
          >
            {t("Chat on WhatsApp")}
          </a>
        ) : null}

        {whatsappQr.src ? (
          <div className="flex items-center gap-4">
            <ContactQr src={whatsappQr.src} label={t("WhatsApp QR code")} />
            <div className="flex flex-col gap-1">
              <p className="text-[16px] font-medium leading-[1.5] text-white">WhatsApp</p>
              <p className="text-[14px] leading-[1.45] text-body">{t("Scan to start a chat")}</p>
            </div>
          </div>
        ) : null}

        {wechatQr.src || wechatId ? (
          <div className="flex items-center gap-4">
            {wechatQr.src ? <ContactQr src={wechatQr.src} label={t("WeChat QR code")} /> : null}
            <div className="flex flex-col gap-1">
              <p className="text-[16px] font-medium leading-[1.5] text-white">{t("WeChat")}</p>
              {wechatId ? (
                <p className="text-[14px] leading-[1.45] text-body">ID: {wechatId}</p>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>

      {hours ? <p className="text-[12px] leading-[1.4] text-white">{hours}</p> : null}
    </aside>
  );
}
