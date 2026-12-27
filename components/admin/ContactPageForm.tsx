"use client";

import { refreshContactPage } from "@/app/admin/(panel)/contact-page/actions";
import {
  ContactPagePreview,
  type PreviewSection,
} from "@/components/admin/contact-page-form/preview";
import { fromRecord, toInput, validate } from "@/components/admin/contact-page-form/model";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { checkEmail, checkPhone } from "@/components/admin/editor/field-errors";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  ImageField,
  PairList,
  Row,
  StringList,
  TagInput,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { FaqList } from "@/components/admin/service-form/lists";
import { getAdminContactPage, updateAdminContactPage } from "@/lib/api/admin";
import { contactPageLimits as limits } from "@/lib/content/contact-page-content";
import type { ContactPageContent, ContactPageRecord } from "@/types";

/** In the order they appear on the page. */
const sections: { id: PreviewSection; label: string }[] = [
  { id: "hero", label: "Top of page" },
  { id: "form", label: "Form" },
  { id: "direct", label: "Direct contact" },
  { id: "offices", label: "Offices" },
  { id: "faq", label: "FAQ" },
];

export function ContactPageForm() {
  return (
    <LoadRecord load={getAdminContactPage}>
      {(record) => <ContactPageEditor record={record} />}
    </LoadRecord>
  );
}

function ContactPageEditor({ record }: { record: ContactPageRecord }) {
  const {
    form: content,
    setForm,
    editor,
    uploadHandlers,
  } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (state) => {
      const saved = await updateAdminContactPage(toInput(state));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshContactPage,
  });

  /** Changes some fields of one section. */
  const patch =
    <S extends keyof ContactPageContent>(section: S) =>
    (fields: Partial<ContactPageContent[S]>) =>
      setForm((current) => ({ ...current, [section]: { ...current[section], ...fields } }));

  const patchHero = patch("hero");
  const patchForm = patch("form");
  const patchDirect = patch("direct");
  const patchFaq = patch("faq");
  const { hero, form, direct, faq } = content;

  return (
    <EditorForm
      title="Contact"
      viewHref="/contact"
      sections={sections}
      editor={editor}
      preview={(active, localize) => (
        <ContactPagePreview content={localize(content)} active={active} />
      )}
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first thing visitors see on /contact."
      >
        <IntroFields value={hero} onChange={patchHero} />
      </Section>

      <Section id="form" title="Form" description="The enquiry form. Answers arrive in Messages.">
        <TextField
          label="Heading"
          value={form.heading}
          onChange={(heading) => patchForm({ heading })}
          maxLength={limits.heading}
          required
        />
        <TagInput
          label="“What is this about?” choices"
          value={form.topics}
          onChange={(topics) => patchForm({ topics })}
          max={limits.topics}
          hint="The first one is selected when the page opens."
        />
        <StringList
          label="“When do you want to start?” choices"
          items={form.timeframes}
          onChange={(timeframes) => patchForm({ timeframes })}
          max={limits.timeframes}
          placeholder="Within 1 month"
          addLabel="Add choice"
        />
        <TextField
          label="Button text"
          value={form.buttonLabel}
          onChange={(buttonLabel) => patchForm({ buttonLabel })}
          maxLength={limits.buttonLabel}
          required
        />
        <ManagedElsewhere links={[{ href: "/admin/services", label: "Services" }]}>
          The “Service” choices are the names of your services. Edit them under
        </ManagedElsewhere>
      </Section>

      <Section
        id="direct"
        title="Direct contact"
        description="The card beside the form. The landing pages show the same contact details. Empty details are hidden."
      >
        <Row>
          <TextField
            label="Name"
            value={direct.name}
            onChange={(name) => patchDirect({ name })}
            maxLength={limits.name}
            required
          />
          <TextField
            label="Job title"
            value={direct.role}
            onChange={(role) => patchDirect({ role })}
            maxLength={limits.role}
          />
        </Row>
        <ImageField
          label="Photo"
          value={direct.photo}
          onChange={(photo) => patchDirect({ photo })}
          showAlt={false}
          previewClassName="aspect-square w-20 rounded-full"
          hint="A square photo of the face."
          {...uploadHandlers}
        />
        <TextArea
          label="Text"
          value={direct.note}
          onChange={(note) => patchDirect({ note })}
          maxLength={limits.paragraph}
          rows={2}
        />
        <TextField
          label="Email"
          check={checkEmail}
          value={direct.email}
          onChange={(email) => patchDirect({ email })}
          maxLength={limits.contact}
        />
        <PairList
          label="Phone numbers"
          items={direct.phones}
          onChange={(phones) => patchDirect({ phones })}
          keys={["label", "number"]}
          placeholders={["Hong Kong", "+852 5999 1089"]}
          max={limits.phones}
          addLabel="Add phone number"
        />
        <TextField
          label="WhatsApp number"
          check={checkPhone}
          value={direct.whatsapp}
          onChange={(whatsapp) => patchDirect({ whatsapp })}
          maxLength={limits.contact}
          hint="With the country code. Opens when visitors click “Chat on WhatsApp”, here and in the FAQ of every page."
        />
        <TextField
          label="WeChat ID"
          translate={false}
          value={direct.wechatId}
          onChange={(wechatId) => patchDirect({ wechatId })}
          maxLength={limits.contact}
        />
        <Row>
          <ImageField
            label="WhatsApp QR code"
            value={direct.whatsappQr}
            onChange={(whatsappQr) => patchDirect({ whatsappQr })}
            showAlt={false}
            keepEdges
            previewClassName="aspect-square w-24 bg-white"
            hint="Replace it when the number changes. Only the code, cropped square."
            {...uploadHandlers}
          />
          <ImageField
            label="WeChat QR code"
            value={direct.wechatQr}
            onChange={(wechatQr) => patchDirect({ wechatQr })}
            showAlt={false}
            keepEdges
            previewClassName="aspect-square w-24 bg-white"
            hint="Replace it when the ID changes. Only the code, cropped square."
            {...uploadHandlers}
          />
        </Row>
        <TextField
          label="Opening hours"
          value={direct.hours}
          onChange={(hours) => patchDirect({ hours })}
          maxLength={limits.hours}
        />
        <ManagedElsewhere links={[{ href: "/admin/prefooter", label: "Footer" }]}>
          The footer has its own copy of the email and numbers. If one changes, update it there too,
          under
        </ManagedElsewhere>
      </Section>

      <Section
        id="offices"
        title="Offices"
        description="Between the form and the FAQ. The same section as on the About page."
      >
        <ManagedElsewhere links={[{ href: "/admin/about", label: "About" }]}>
          The texts, addresses and photos are shared by both pages. Edit them in the Offices tab of
        </ManagedElsewhere>
      </Section>

      <Section
        id="faq"
        title="FAQ"
        description="Questions at the bottom of the page. Remove every question to hide it."
      >
        <IntroFields value={faq} onChange={patchFaq} />
        <FaqList items={faq.items} onChange={(items) => patchFaq({ items })} />
      </Section>
    </EditorForm>
  );
}

type Intro = { eyebrow: string; heading: string; accent: string; paragraph: string };

function IntroFields({
  value,
  onChange,
}: {
  value: Intro;
  onChange: (fields: Partial<Intro>) => void;
}) {
  return (
    <>
      <TextField
        label="Small label above the heading"
        value={value.eyebrow}
        onChange={(eyebrow) => onChange({ eyebrow })}
        maxLength={limits.eyebrow}
        required
      />
      <Row>
        <TextField
          label="Heading"
          value={value.heading}
          onChange={(heading) => onChange({ heading })}
          maxLength={limits.heading}
          required
        />
        <TextField
          label="Heading, second line"
          value={value.accent}
          onChange={(accent) => onChange({ accent })}
          maxLength={limits.heading}
          hint="Shown in blue italic. Optional."
        />
      </Row>
      <TextArea
        label="Text"
        value={value.paragraph}
        onChange={(paragraph) => onChange({ paragraph })}
        maxLength={limits.paragraph}
        rows={3}
      />
    </>
  );
}
