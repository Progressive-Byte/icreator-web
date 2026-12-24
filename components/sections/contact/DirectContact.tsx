import Image from "next/image";
import { buttonStyles } from "@/components/ui/Button";
import { directChannels, wechatId, whatsappHref } from "@/lib/content/contact";
import { cn } from "@/lib/utils";
import { WeChatQr, WhatsAppQr } from "./WeChatQr";

type DirectContactProps = {
  lead?: { name: string; role: string; image: string; alt: string };
  /** Text under "WeChat"; defaults to "ID: <wechat id>". */
  wechatLabel?: string;
  className?: string;
};

/** The dark "direct contact" card beside the enquiry form (Contact page, landing page 1). */
export function DirectContact({
  lead = {
    name: "Winnie Yi",
    role: "Project Lead - iCreator",
    image: "/images/project-lead.jpeg",
    alt: "Winnie Yi",
  },
  wechatLabel = `ID: ${wechatId}`,
  className,
}: DirectContactProps) {
  return (
    <aside
      id="direct-contact"
      aria-label="Direct contact"
      className={cn(
        "flex flex-col justify-between gap-10 self-stretch rounded-[24px] border border-white/[0.07] bg-[linear-gradient(180deg,#081520_0%,#0f3358_100%)] px-6 py-8 transition-colors duration-300 hover:border-white/[0.14] sm:px-9 sm:py-10 lg:w-[400px] lg:shrink-0",
        className,
      )}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-[14px]">
          <Image
            src={lead.image}
            alt={lead.alt}
            width={56}
            height={56}
            sizes="56px"
            className="size-14 shrink-0 rounded-full object-cover ring-1 ring-white/[0.16]"
          />
          <div className="flex flex-col gap-0.5">
            <p className="text-[16px] font-medium leading-[1.5] text-white">{lead.name}</p>
            <p className="text-[14px] leading-[1.45] text-body">{lead.role}</p>
          </div>
        </div>

        <p className="text-[16px] font-light leading-[1.5] text-body">
          You talk to one lead from the first call, and every enquiry gets a reply within one
          working day.
        </p>

        <ul className="flex flex-col text-[14px] leading-[1.45]">
          {directChannels.map((channel, index) => (
            <li
              key={channel.label}
              className={
                index === 0
                  ? "flex justify-between gap-4 border-y border-white/[0.12] py-[14px]"
                  : "flex justify-between gap-4 border-b border-white/[0.12] py-[14px]"
              }
            >
              <span className="shrink-0 text-white">{channel.label}</span>
              <div className="flex flex-col items-end gap-0.5 text-right">
                {channel.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-white decoration-accent/60 underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {link.value}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className={buttonStyles({
            variant: "secondary",
            size: "md",
            className:
              "h-[46px] w-full rounded-lg border-white/[0.16] bg-white/[0.07] px-0 text-white hover:bg-white/[0.12]",
          })}
        >
          Chat on WhatsApp
        </a>

        <div className="flex items-center gap-4">
          <WhatsAppQr />
          <div className="flex flex-col gap-1">
            <p className="text-[16px] font-medium leading-[1.5] text-white">WhatsApp</p>
            <p className="text-[14px] leading-[1.45] text-body">Scan to start a chat</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <WeChatQr />
          <div className="flex flex-col gap-1">
            <p className="text-[16px] font-medium leading-[1.5] text-white">WeChat</p>
            <p className="text-[14px] leading-[1.45] text-body">{wechatLabel}</p>
          </div>
        </div>
      </div>

      <p className="text-[12px] leading-[1.4] text-white">
        Business days, 09:00–19:00 · time zone confirmed per project
      </p>
    </aside>
  );
}
