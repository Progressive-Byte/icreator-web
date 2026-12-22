"use client";

import type { ReactNode } from "react";
import {
  AddButton,
  Hint,
  Row,
  RowActions,
  SelectField,
  StringList,
  TagInput,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { serviceLimits } from "@/lib/content/services-content";
import type { ImageCrop } from "@/lib/image-crop";
import type { DetailFaq, DetailPoint, ServiceCase, ServiceFeature } from "@/types";
import { ContentImageField } from "./fields";
import {
  emptyCase,
  emptyChannelGroup,
  emptyFaq,
  emptyPair,
  emptyPoint,
  emptySituationItem,
} from "./model";

type UploadHandlers = {
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

type ChannelGroup = Extract<ServiceFeature, { kind: "channels" }>["groups"][number];
type SituationFeatureItem = Extract<ServiceFeature, { kind: "situations" }>["items"][number];

function CountHeader({ label, count, max }: { label: string; count: number; max: number }) {
  return (
    <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
      {label}
      <span className="text-[12px] font-normal tabular-nums text-white/40">
        {count}/{max}
      </span>
    </span>
  );
}

function ListCard({
  label,
  index,
  count,
  onMove,
  onRemove,
  children,
}: {
  label: string;
  index: number;
  count: number;
  onMove: (to: number) => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-white">{label}</span>
        <RowActions index={index} count={count} onMove={onMove} onRemove={onRemove} />
      </div>
      {children}
    </div>
  );
}

function withMedia<T extends { image?: string; crop?: ImageCrop }>(
  item: T,
  next: { src: string; crop?: ImageCrop },
): T {
  const copy = { ...item, image: next.src } as T & { crop?: ImageCrop };
  if (next.crop) copy.crop = next.crop;
  else delete copy.crop;
  return copy;
}

export function PointList({
  label,
  addLabel,
  hint,
  items,
  onChange,
  max,
  imageRequired = false,
  allowImage = false,
  onUploadingChange,
  onError,
}: {
  label: string;
  addLabel: string;
  hint?: ReactNode;
  items: DetailPoint[];
  onChange: (items: DetailPoint[]) => void;
  max: number;
  imageRequired?: boolean;
  allowImage?: boolean;
} & Partial<UploadHandlers>) {
  const withImage = imageRequired || allowImage;

  return (
    <div className="flex flex-col gap-3">
      <CountHeader label={label} count={items.length} max={max} />

      {items.map((item, index) => {
        const update = (patch: Partial<DetailPoint>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`${label.replace(/s$/, "")} ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              value={item.title}
              onChange={(title) => update({ title })}
              maxLength={serviceLimits.detailTitle}
              required
            />
            <TextArea
              label="Description"
              value={item.description}
              onChange={(description) => update({ description })}
              maxLength={serviceLimits.detailDescription}
              required
              counter
              rows={2}
            />
            {withImage ? (
              <ContentImageField
                label={imageRequired ? "Image" : "Image (optional)"}
                src={item.image ?? ""}
                crop={item.crop}
                onChange={(media) =>
                  onChange(items.map((row, i) => (i === index ? withMedia(row, media) : row)))
                }
                required={imageRequired}
                previewClassName="aspect-[4/3] w-28"
                onUploadingChange={onUploadingChange ?? (() => {})}
                onError={onError ?? (() => {})}
              />
            ) : null}
          </ListCard>
        );
      })}

      <AddButton
        label={addLabel}
        disabled={items.length >= max}
        onClick={() => onChange([...items, emptyPoint(withImage)])}
      />
      {hint ? <Hint>{hint}</Hint> : null}
    </div>
  );
}

export function ChannelGroupList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: ChannelGroup[];
  onChange: (items: ChannelGroup[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Groups" count={items.length} max={serviceLimits.groups} />

      {items.map((item, index) => {
        const update = (patch: Partial<ChannelGroup>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Group ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              value={item.title}
              onChange={(title) => update({ title })}
              maxLength={serviceLimits.detailTitle}
              required
            />
            <TextArea
              label="Caption"
              value={item.caption}
              onChange={(caption) => update({ caption })}
              maxLength={serviceLimits.detailDescription}
              required
              counter
              rows={2}
            />
            <TagInput
              label="Tags"
              value={item.tags}
              onChange={(tags) => update({ tags })}
              max={serviceLimits.tags}
            />
            <ContentImageField
              label="Image (optional)"
              src={item.image ?? ""}
              onChange={(media) => update({ image: media.src || undefined })}
              previewClassName="aspect-[4/3] w-28"
              onUploadingChange={onUploadingChange}
              onError={onError}
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add group"
        disabled={items.length >= serviceLimits.groups}
        onClick={() => onChange([...items, emptyChannelGroup()])}
      />
    </div>
  );
}

export function SituationFeatureList({
  items,
  onChange,
}: {
  items: SituationFeatureItem[];
  onChange: (items: SituationFeatureItem[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Situations" count={items.length} max={serviceLimits.situations} />

      {items.map((item, index) => {
        const update = (patch: Partial<SituationFeatureItem>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Situation ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="Title"
                value={item.title}
                onChange={(title) => update({ title })}
                maxLength={serviceLimits.detailTitle}
                required
              />
              <SelectField
                label="Card style"
                value={item.featured ? "featured" : "standard"}
                onChange={(value) => update({ featured: value === "featured" })}
                options={[
                  { value: "standard", label: "Standard" },
                  { value: "featured", label: "Featured (dark card)" },
                ]}
              />
            </Row>
            <TextArea
              label="Description"
              value={item.description}
              onChange={(description) => update({ description })}
              maxLength={serviceLimits.detailDescription}
              required
              counter
              rows={2}
            />
            <StringList
              label="Includes"
              items={item.includes}
              onChange={(includes) => update({ includes })}
              max={serviceLimits.situationIncludes}
              placeholder="What this situation includes"
              addLabel="Add line"
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add situation"
        disabled={items.length >= serviceLimits.situations}
        onClick={() => onChange([...items, emptySituationItem()])}
      />
    </div>
  );
}

export function CaseList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: ServiceCase[];
  onChange: (items: ServiceCase[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Fixed cases" count={items.length} max={serviceLimits.cases} />

      {items.map((item, index) => {
        const update = (patch: Partial<ServiceCase>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Case ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="Company"
                value={item.company}
                onChange={(company) => update({ company })}
                maxLength={serviceLimits.detailTitle}
                required
              />
              <TextField
                label="Title"
                value={item.title}
                onChange={(title) => update({ title })}
                maxLength={serviceLimits.detailTitle}
                required
              />
            </Row>
            <TextArea
              label="Result line"
              value={item.result}
              onChange={(result) => update({ result })}
              maxLength={serviceLimits.detailDescription}
              required
              counter
              rows={2}
            />
            <TagInput
              label="Tags"
              value={item.tags}
              onChange={(tags) => update({ tags })}
              max={serviceLimits.caseTags}
            />
            <ContentImageField
              label="Case image"
              src={item.image}
              crop={item.crop}
              alt={item.alt}
              showAlt
              onChange={(media) => {
                const next: ServiceCase = {
                  company: item.company,
                  title: item.title,
                  tags: item.tags,
                  result: item.result,
                  image: media.src,
                  ...(media.crop ? { crop: media.crop } : {}),
                  alt: media.alt ?? item.alt,
                };
                onChange(items.map((row, i) => (i === index ? next : row)));
              }}
              required
              previewClassName="aspect-[4/3] w-28"
              onUploadingChange={onUploadingChange}
              onError={onError}
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add case"
        disabled={items.length >= serviceLimits.cases}
        onClick={() => onChange([...items, emptyCase()])}
      />
      <Hint>Leave this list empty to pull matching projects from the projects API instead.</Hint>
    </div>
  );
}

export function FaqList({
  items,
  onChange,
}: {
  items: DetailFaq[];
  onChange: (items: DetailFaq[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="FAQ items" count={items.length} max={serviceLimits.faqs} />

      {items.map((item, index) => {
        const update = (patch: Partial<DetailFaq>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Question ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Question"
              value={item.question}
              onChange={(question) => update({ question })}
              maxLength={serviceLimits.faqQuestion}
              required
            />
            <TextArea
              label="Answer"
              value={item.answer}
              onChange={(answer) => update({ answer })}
              maxLength={serviceLimits.faqAnswer}
              required
              counter
              rows={3}
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add question"
        disabled={items.length >= serviceLimits.faqs}
        onClick={() => onChange([...items, emptyFaq()])}
      />
    </div>
  );
}

export function ServicePairList({
  items,
  onChange,
  options,
}: {
  items: { id: string; description: string }[];
  onChange: (items: { id: string; description: string }[]) => void;
  options: Array<{ value: string; label: string }>;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Paired services" count={items.length} max={serviceLimits.pairs} />

      {items.map((item, index) => {
        const update = (patch: Partial<{ id: string; description: string }>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        const selectOptions = [
          { value: "", label: "Choose a service" },
          ...options,
          ...(item.id && !options.some((option) => option.value === item.id)
            ? [{ value: item.id, label: `${item.id} (not found)` }]
            : []),
        ];

        return (
          <ListCard
            key={index}
            label={`Pair ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <SelectField
                label="Service"
                value={item.id}
                onChange={(id) => update({ id })}
                options={selectOptions}
                required
              />
              <TextField
                label="Description"
                value={item.description}
                onChange={(description) => update({ description })}
                maxLength={serviceLimits.detailDescription}
                required
              />
            </Row>
          </ListCard>
        );
      })}

      <AddButton
        label="Add paired service"
        disabled={items.length >= serviceLimits.pairs}
        onClick={() => onChange([...items, emptyPair()])}
      />
    </div>
  );
}
