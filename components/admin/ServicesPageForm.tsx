"use client";

import type { ReactNode } from "react";
import { refreshServicesPage } from "@/app/admin/(panel)/services-page/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { checkLink } from "@/components/admin/editor/field-errors";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { useEditor } from "@/components/admin/editor/useEditor";
import {
  AddButton,
  CheckField,
  ImageField,
  Row,
  TagInput,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { FaqList } from "@/components/admin/service-form/lists";
import {
  ServicesPagePreview,
  type PreviewSection,
} from "@/components/admin/services-page-form/preview";
import { getAdminServicesPage, updateAdminServicesPage } from "@/lib/api/admin";
import { servicesPageLimits as limits } from "@/lib/content/services-page-content";
import type { ServicesPageContent, ServicesPageRecord } from "@/types";
import { fromRecord, toInput, validate } from "./services-page-form/model";

/** In the order they appear on the page. The services themselves have their own editor. */
const sections: { id: PreviewSection; label: string }[] = [
  { id: "hero", label: "Top of page" },
  { id: "situations", label: "Situations" },
  { id: "ways", label: "Ways of working" },
  { id: "quote", label: "Quote" },
  { id: "faq", label: "FAQ" },
];

export function ServicesPageForm() {
  return (
    <LoadRecord load={getAdminServicesPage}>
      {(record) => <ServicesPageEditor record={record} />}
    </LoadRecord>
  );
}

function ServicesPageEditor({ record }: { record: ServicesPageRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: fromRecord(record),
    updatedAt: record.updatedAt,
    validate,
    save: async (content) => {
      const saved = await updateAdminServicesPage(toInput(content));
      return { form: fromRecord(saved), updatedAt: saved.updatedAt };
    },
    refresh: refreshServicesPage,
  });

  /** Changes some fields of one section. */
  const patch =
    <S extends keyof ServicesPageContent>(section: S) =>
    (fields: Partial<ServicesPageContent[S]>) =>
      setForm((current) => ({ ...current, [section]: { ...current[section], ...fields } }));

  const patchHero = patch("hero");
  const patchSituations = patch("situations");
  const patchWays = patch("ways");
  const patchQuote = patch("quote");
  const patchFaq = patch("faq");
  const { hero, situations, ways, quote, faq } = form;

  return (
    <EditorForm
      title="Services page"
      viewHref="/services"
      sections={sections}
      editor={editor}
      preview={(active, localize) => (
        <ServicesPagePreview content={localize(form)} active={active} />
      )}
    >
      <Section
        id="hero"
        title="Top of page"
        description="The first thing visitors see on /services."
      >
        <HeadingFields value={hero} onChange={patchHero} />
        <TextArea
          label="Text"
          value={hero.paragraph}
          onChange={(paragraph) => patchHero({ paragraph })}
          maxLength={limits.paragraph}
          required
          counter
          rows={3}
        />
        <TextField
          label="Link text"
          value={hero.linkLabel}
          onChange={(linkLabel) => patchHero({ linkLabel })}
          maxLength={limits.linkLabel}
          hint="Jumps down to the situations. Empty hides it."
        />
        <Row>
          <ImageField
            label="Floating picture, left"
            value={hero.leftArt}
            onChange={(leftArt) => patchHero({ leftArt })}
            showAlt={false}
            keepEdges
            previewClassName="aspect-square w-24 bg-[#05070C]"
            hint="Transparent PNG or WebP. Shown on wide screens."
            {...uploadHandlers}
          />
          <ImageField
            label="Floating picture, right"
            value={hero.rightArt}
            onChange={(rightArt) => patchHero({ rightArt })}
            showAlt={false}
            keepEdges
            previewClassName="aspect-square w-24 bg-[#05070C]"
            hint="Transparent PNG or WebP. Shown on wide screens."
            {...uploadHandlers}
          />
        </Row>
        <ManagedElsewhere links={[{ href: "/admin/services", label: "Services" }]}>
          The service cards below this part are edited under
        </ManagedElsewhere>
      </Section>

      <Section
        id="situations"
        title="Situations"
        description="Helps visitors who don't know which service they need. Remove every card to hide it."
      >
        <LabelField
          value={situations.eyebrow}
          onChange={(eyebrow) => patchSituations({ eyebrow })}
        />
        <HeadingFields value={situations} onChange={patchSituations} />
        <CardList
          label="Situations"
          noun="situation"
          items={situations.items}
          max={limits.situations}
          blank={{ title: "", description: "", suggest: [] }}
          onChange={(items) => patchSituations({ items })}
        >
          {(item, update) => (
            <TagInput
              label="We'd suggest"
              value={item.suggest}
              onChange={(suggest) => update({ suggest })}
              max={limits.suggestions}
              placeholder="A service, then Enter"
            />
          )}
        </CardList>
      </Section>

      <Section
        id="ways"
        title="Ways of working"
        description="The cards that compare how clients can work with you. Remove every card to hide it."
      >
        <LabelField value={ways.eyebrow} onChange={(eyebrow) => patchWays({ eyebrow })} />
        <HeadingFields value={ways} onChange={patchWays} />
        <TextArea
          label="Text"
          value={ways.paragraph}
          onChange={(paragraph) => patchWays({ paragraph })}
          maxLength={limits.paragraph}
          hint="Leave empty to hide it."
          rows={2}
        />
        <CardList
          label="Cards"
          noun="card"
          items={ways.items}
          max={limits.ways}
          blank={{ title: "", description: "", note: "", highlight: false }}
          onChange={(items) => patchWays({ items })}
        >
          {(item, update) => (
            <>
              <TextArea
                label="Small text at the bottom"
                value={item.note}
                onChange={(note) => update({ note })}
                maxLength={limits.cardText}
                rows={2}
              />
              <CheckField
                label="Highlight this card"
                hint="Dark background and a “Core” badge."
                checked={item.highlight}
                onChange={(highlight) => update({ highlight })}
              />
            </>
          )}
        </CardList>
        <Row>
          <TextField
            label="Link text"
            value={ways.linkLabel}
            onChange={(linkLabel) => patchWays({ linkLabel })}
            maxLength={limits.linkLabel}
            hint="Empty hides the link."
          />
          <TextField
            label="Link goes to"
            check={checkLink}
            value={ways.linkHref}
            onChange={(linkHref) => patchWays({ linkHref })}
            maxLength={limits.href}
            hint="A page (/how-we-work) or a full web address."
          />
        </Row>
      </Section>

      <Section id="quote" title="Quote" description="The client quote in the dark panel.">
        <TextArea
          label="Quote"
          value={quote.lead}
          onChange={(lead) => patchQuote({ lead })}
          maxLength={limits.quote}
          required
          counter
          rows={3}
        />
        <TextArea
          label="Highlighted ending"
          value={quote.highlight}
          onChange={(highlight) => patchQuote({ highlight })}
          maxLength={limits.quote}
          hint="Continues the quote in white."
          rows={2}
        />
        <Row>
          <TextField
            label="Name"
            value={quote.name}
            onChange={(name) => patchQuote({ name })}
            maxLength={limits.name}
            required
          />
          <TextField
            label="Job title"
            value={quote.role}
            onChange={(role) => patchQuote({ role })}
            maxLength={limits.role}
          />
        </Row>
      </Section>

      <Section
        id="faq"
        title="FAQ"
        description="Questions at the bottom of the page. Remove every question to hide it."
      >
        <LabelField value={faq.eyebrow} onChange={(eyebrow) => patchFaq({ eyebrow })} />
        <HeadingFields value={faq} onChange={patchFaq} />
        <TextArea
          label="Text"
          value={faq.paragraph}
          onChange={(paragraph) => patchFaq({ paragraph })}
          maxLength={limits.paragraph}
          rows={2}
        />
        <FaqList items={faq.items} onChange={(items) => patchFaq({ items })} />
      </Section>
    </EditorForm>
  );
}

function LabelField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <TextField
      label="Small label above the heading"
      value={value}
      onChange={onChange}
      maxLength={limits.eyebrow}
      required
    />
  );
}

function HeadingFields({
  value,
  onChange,
}: {
  value: { heading: string; accent: string };
  onChange: (fields: { heading?: string; accent?: string }) => void;
}) {
  return (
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
  );
}

/** Folded cards with a title and a text, plus the fields given as children. */
function CardList<T extends { title: string; description: string }>({
  label,
  noun,
  items,
  max,
  blank,
  onChange,
  children,
}: {
  label: string;
  noun: string;
  items: T[];
  max: number;
  blank: T;
  onChange: (items: T[]) => void;
  children: (item: T, update: (fields: Partial<T>) => void) => ReactNode;
}) {
  const name = noun.charAt(0).toUpperCase() + noun.slice(1);

  return (
    <div className="flex flex-col gap-3">
      <CountHeader label={label} count={items.length} max={max} />
      {items.map((item, index) => {
        const update = (fields: Partial<T>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...fields } : row)));

        return (
          <ListCard
            key={index}
            label={`${name} ${index + 1}`}
            title={item.title}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              value={item.title}
              onChange={(title) => update({ title } as Partial<T>)}
              maxLength={limits.cardTitle}
              required
            />
            <TextArea
              label="Text"
              value={item.description}
              onChange={(description) => update({ description } as Partial<T>)}
              maxLength={limits.cardText}
              required
              rows={2}
            />
            {children(item, update)}
          </ListCard>
        );
      })}
      <AddButton
        label={`Add ${noun}`}
        disabled={items.length >= max}
        onClick={() => onChange([...items, blank])}
      />
    </div>
  );
}
