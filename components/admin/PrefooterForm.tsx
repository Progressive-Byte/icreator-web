"use client";

import { Eye } from "lucide-react";
import { refreshPrefooter } from "@/app/admin/(panel)/prefooter/actions";
import { checkEmail, checkLink, checkPhone } from "@/components/admin/editor/field-errors";
import { useSiteText } from "@/components/admin/editor/chinese";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  AddButton,
  Hint,
  ImageField,
  PairList,
  Row,
  StringList,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { adminInput, adminLabel } from "@/components/admin/styles";
import { getAdminPrefooter, updateAdminPrefooter } from "@/lib/api/admin";
import { defaultWordmark, prefooterLimits } from "@/lib/content/prefooter-content";
import { cn } from "@/lib/utils";
import type { FooterContent, FooterOffice, PrefooterRecord } from "@/types";
import { fromRecord, toInput, validate } from "./prefooter-form/model";

const sections = [
  { id: "text", label: "Text and button" },
  { id: "contact", label: "Contact details" },
  { id: "links", label: "Links" },
  { id: "logo", label: "Logos" },
] as const;

export function PrefooterForm() {
  return (
    <LoadRecord load={getAdminPrefooter}>
      {(record) => <PrefooterEditor record={record} />}
    </LoadRecord>
  );
}

function PrefooterEditor({ record }: { record: PrefooterRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminPrefooter(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshPrefooter,
  });

  const { footer } = form;
  const patch = (fields: Partial<FooterContent>) =>
    setForm((current) => ({ ...current, footer: { ...current.footer, ...fields } }));

  const percent = Math.round(form.opacity * 100);
  const updateOpacity = (opacity: number) => setForm((current) => ({ ...current, opacity }));

  return (
    <EditorForm
      title="Footer"
      viewHref="/"
      sections={sections}
      editor={editor}
      preview={(active, localize) =>
        active !== "logo" ? (
          <FooterPreview footer={localize(footer)} />
        ) : (
          <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
                <Eye size={12} strokeWidth={1.75} />
                Live preview
              </span>
              <span className="text-[10px] text-white/60">Updates as you edit</span>
            </div>
            <div className="p-3">
              <div className="flex flex-col items-center gap-6 overflow-hidden rounded-lg bg-navy px-4 py-8">
                {form.logo.src.trim() ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.logo.src}
                    alt=""
                    style={{ opacity: form.opacity }}
                    className="h-auto w-24 object-contain"
                  />
                ) : (
                  <span className="text-[11px] text-white/60">Add the emblem to preview it.</span>
                )}
                {form.wordmark.src.trim() ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={form.wordmark.src}
                    alt=""
                    className="h-auto max-h-14 w-56 max-w-full object-contain"
                  />
                ) : (
                  <span className="text-[11px] text-white/60">Add the wide logo to preview it.</span>
                )}
              </div>
              <p className="mt-2 text-center text-[11px] text-white/60">Emblem: {percent}% visible</p>
            </div>
          </div>
        )
      }
    >
      <Section
        id="text"
        title="Text and button"
        description="The left side of the footer, on every page."
      >
        <Row>
          <TextField
            label="Heading"
            value={footer.heading}
            onChange={(heading) => patch({ heading })}
            maxLength={prefooterLimits.heading}
            required
          />
          <TextField
            label="Heading, second line"
            value={footer.accent}
            onChange={(accent) => patch({ accent })}
            maxLength={prefooterLimits.heading}
            hint="Shown in blue italic. Optional."
          />
        </Row>
        <TextArea
          label="Text"
          value={footer.paragraph}
          onChange={(paragraph) => patch({ paragraph })}
          maxLength={prefooterLimits.paragraph}
          counter
          rows={3}
        />
        <Row>
          <TextField
            label="Button text"
            value={footer.buttonLabel}
            onChange={(buttonLabel) => patch({ buttonLabel })}
            maxLength={prefooterLimits.buttonLabel}
            required
          />
          <TextField
            label="Button goes to"
            check={checkLink}
            value={footer.buttonHref}
            onChange={(buttonHref) => patch({ buttonHref })}
            maxLength={prefooterLimits.href}
            hint="A page (/contact) or a full web address."
            required
          />
        </Row>
        <TextField
          label="Copyright line"
          value={footer.copyright}
          onChange={(copyright) => patch({ copyright })}
          maxLength={prefooterLimits.copyright}
          hint="At the very bottom. The © and the year are added for you."
          required
        />
      </Section>

      <Section
        id="contact"
        title="Contact details"
        description="Shown in the footer and beside the “Book a consult” form. Leave a field empty to hide it."
      >
        <ManagedElsewhere links={[{ href: "/admin/contact-page", label: "Contact" }]}>
          The Contact page has its own copy of these details. If a number changes, update it there
          too, under
        </ManagedElsewhere>
        <Row>
          <TextField
            label="Email"
            check={checkEmail}
            value={footer.email}
            onChange={(email) => patch({ email })}
            maxLength={prefooterLimits.contact}
          />
          <TextField
            label="WhatsApp number"
            check={checkPhone}
            value={footer.whatsapp}
            onChange={(whatsapp) => patch({ whatsapp })}
            maxLength={prefooterLimits.contact}
            hint="With the country code."
          />
        </Row>
        <TextField
          label="WeChat ID"
          translate={false}
          value={footer.wechatId}
          onChange={(wechatId) => patch({ wechatId })}
          maxLength={prefooterLimits.contact}
          hint="Shown beside the “Book a consult” form. The footer only says “WeChat”."
        />
        <StringList
          label="Phone numbers"
          items={footer.phones}
          onChange={(phones) => patch({ phones })}
          max={prefooterLimits.phones}
          placeholder="+852 1234 5678"
          addLabel="Add phone number"
        />
        <OfficeList offices={footer.offices} onChange={(offices) => patch({ offices })} />
      </Section>

      <Section
        id="links"
        title="Links"
        description="The Services links are filled in from your services, so they always match."
      >
        <PairList
          label="Company links"
          items={footer.companyLinks}
          onChange={(companyLinks) => patch({ companyLinks })}
          keys={["label", "href"]}
          placeholders={["Link text", "/about"]}
          check={checkLink}
          max={prefooterLimits.links}
          addLabel="Add link"
        />
        <PairList
          label="Social links"
          hint="Shown at the bottom right. Each opens in a new tab."
          items={footer.socialLinks}
          onChange={(socialLinks) => patch({ socialLinks })}
          keys={["label", "href"]}
          placeholders={["LinkedIn", "https://www.linkedin.com/company/…"]}
          check={checkLink}
          max={prefooterLimits.links}
          addLabel="Add social link"
        />
      </Section>

      <Section id="logo" title="Logos" description="The two logos at the top of the footer, on every page.">
        <ImageField
          label="Emblem"
          value={form.logo}
          onChange={(logo) => setForm((current) => ({ ...current, logo }))}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
          previewClassName="aspect-[247/266] w-28"
          showAlt={false}
          keepEdges
          hint="The tall one, half above the footer. Use a PNG or WebP with a transparent background."
          required
        />

        <div className={adminLabel}>
          <span>
            Emblem visibility <span className="text-accent">*</span>
          </span>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={form.opacity}
              onChange={(event) => updateOpacity(Number(event.target.value))}
              aria-label="Footer logo opacity"
              className="h-2 w-full cursor-pointer accent-[#0A8FE8]"
            />
            <input
              type="number"
              min={0}
              max={100}
              step={1}
              value={percent}
              onChange={(event) => {
                const raw = event.target.value;
                if (raw === "") return;
                const parsed = Number(raw);
                if (Number.isFinite(parsed)) {
                  updateOpacity(Math.min(100, Math.max(0, parsed)) / 100);
                }
              }}
              aria-label="Footer logo opacity percent"
              className={cn(adminInput, "h-10 w-20 shrink-0 text-center")}
            />
            <span className="shrink-0 text-[13px] tabular-nums text-mist">%</span>
          </div>
          <Hint>0% hides the emblem, 100% shows it at full strength.</Hint>
        </div>

        <ImageField
          label="Wide logo"
          value={form.wordmark}
          onChange={(wordmark) => setForm((current) => ({ ...current, wordmark }))}
          onUploadingChange={uploadHandlers.onUploadingChange}
          onError={uploadHandlers.onError}
          previewClassName="aspect-[4/1] w-48 p-2"
          showAlt={false}
          keepEdges
          hint="The name in large letters, below the emblem. Use a light logo with a transparent background, because the footer is dark blue."
          required
        />
        {form.wordmark.src !== defaultWordmark.src ? (
          <button
            type="button"
            onClick={() =>
              setForm((current) => ({ ...current, wordmark: { ...defaultWordmark } }))
            }
            className="inline-flex h-9 items-center self-start rounded-lg border border-white/[0.16] px-3 text-[13px] font-medium text-white transition-colors hover:border-accent hover:text-accent"
          >
            Use the navbar logo
          </button>
        ) : null}
      </Section>
    </EditorForm>
  );
}

function OfficeList({
  offices,
  onChange,
}: {
  offices: FooterOffice[];
  onChange: (offices: FooterOffice[]) => void;
}) {
  const update = (index: number, fields: Partial<FooterOffice>) =>
    onChange(offices.map((office, i) => (i === index ? { ...office, ...fields } : office)));

  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Offices" count={offices.length} max={prefooterLimits.offices} />
      {offices.map((office, index) => (
        <ListCard
          key={index}
          label={`Office ${index + 1}`}
          title={office.city}
          index={index}
          count={offices.length}
          onMove={(to) => onChange(move(offices, index, to))}
          onRemove={() => onChange(offices.filter((_, i) => i !== index))}
        >
          <TextField
            label="City"
            value={office.city}
            onChange={(city) => update(index, { city })}
            maxLength={prefooterLimits.city}
            required
          />
          <TextArea
            label="Address"
            value={office.address}
            onChange={(address) => update(index, { address })}
            maxLength={prefooterLimits.address}
            hint="Line breaks show on the site."
            required
            rows={3}
          />
        </ListCard>
      ))}
      <AddButton
        label="Add office"
        disabled={offices.length >= prefooterLimits.offices}
        onClick={() => onChange([...offices, { city: "", address: "" }])}
      />
    </div>
  );
}

function FooterPreview({ footer }: { footer: FooterContent }) {
  const t = useSiteText();
  const contact = [
    footer.email,
    ...footer.phones,
    footer.whatsapp && "WhatsApp",
    footer.wechatId && t("WeChat"),
  ].filter((item) => item.trim());
  const columns = [
    { title: t("Company"), items: footer.companyLinks.map((link) => link.label) },
    { title: t("Connect"), items: contact },
  ];
  const small = "text-[8px] uppercase tracking-[0.14em] text-mist/60";

  return (
    <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">
          <Eye size={12} strokeWidth={1.75} />
          Live preview
        </span>
        <span className="text-[10px] text-white/60">Updates as you edit</span>
      </div>
      <div className="bg-navy-deep p-4 text-[10px] text-mist/85 wrap-anywhere">
        <p className="text-[22px] leading-[1.05] text-white">
          {footer.heading || "Heading"}
          <span className="block italic text-accent">{footer.accent}</span>
        </p>
        <p className="mt-1.5 text-body">{footer.paragraph}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-[9px] font-medium text-white">
          <span className="hero-cta inline-flex h-6 items-center rounded-md px-3">
            {footer.buttonLabel || "Button text"}
          </span>
          {footer.whatsapp.trim() ? (
            <span className="inline-flex h-6 items-center rounded-md border border-white/[0.16] bg-white/[0.07] px-3">
              {t("Chat on WhatsApp")}
            </span>
          ) : null}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4">
          {columns.map((column) => (
            <div key={column.title}>
              <p className={small}>{column.title}</p>
              <ul className="mt-2 flex flex-col gap-1">
                {column.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={cn(small, "mt-5")}>{t("Offices")}</p>
        <div className="mt-2 grid grid-cols-2 gap-4">
          {footer.offices.map((office, index) => (
            <div key={index}>
              <p>{office.city}</p>
              <p className="mt-0.5 whitespace-pre-line text-[8px] text-body">{office.address}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[8px] text-mist/70">
          © {new Date().getFullYear()} {footer.copyright}
        </p>
        <p className="mt-1 text-[8px] text-mist/70">
          {[t("Privacy policy"), ...footer.socialLinks.map((link) => link.label)]
            .filter((label) => label.trim())
            .join(" · ")}
        </p>
      </div>
    </div>
  );
}
