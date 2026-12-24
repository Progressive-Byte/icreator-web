"use client";

import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import {
  AddButton,
  ImageField,
  Row,
  SelectField,
  StringList,
  TagInput,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { howWeWorkLimits } from "@/lib/content/how-we-work-content";
import type {
  HowWeWorkAllianceSideContent,
  HowWeWorkFaqContent,
  HowWeWorkPlanContent,
  HowWeWorkResponsePointContent,
  HowWeWorkStepContent,
} from "@/types";
import { emptyFaq, emptyMedia, emptyPlan, emptyPoint, emptySide, emptyStep } from "./model";

type UploadHandlers = {
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

export function PlanListEditor({
  items,
  onChange,
}: {
  items: HowWeWorkPlanContent[];
  onChange: (items: HowWeWorkPlanContent[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Plans" count={items.length} max={howWeWorkLimits.plans} />

      {items.map((item, index) => {
        const update = (patch: Partial<HowWeWorkPlanContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Plan ${index + 1}`}
            title={item.name}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="Name"
                required
                maxLength={howWeWorkLimits.planName}
                value={item.name}
                onChange={(name) => update({ name })}
                placeholder="Alliance Standard"
              />
              <TextField
                label="Badge (optional)"
                maxLength={howWeWorkLimits.eyebrow}
                value={item.badge ?? ""}
                onChange={(badge) => update({ badge })}
                placeholder="Core engagement"
                hint="Small pill beside the plan name."
              />
            </Row>
            <Row>
              <TextField
                label="Price"
                required
                maxLength={howWeWorkLimits.price}
                value={item.price}
                onChange={(price) => update({ price })}
                placeholder="RMB 50,000"
              />
              <TextField
                label="Price note"
                required
                maxLength={howWeWorkLimits.priceNote}
                value={item.priceNote}
                onChange={(priceNote) => update({ priceNote })}
                placeholder="per month · reference fee"
              />
            </Row>
            <TextArea
              label="Description"
              required
              counter
              maxLength={howWeWorkLimits.planDescription}
              rows={2}
              value={item.description}
              onChange={(description) => update({ description })}
            />
            <StringList
              label="Includes"
              items={item.includes}
              onChange={(includes) => update({ includes })}
              max={howWeWorkLimits.planIncludes}
              placeholder="Project liaison"
              addLabel="Add include line"
            />
            <Row>
              <SelectField
                label="Card style"
                value={item.core ? "core" : "standard"}
                options={[
                  { value: "standard", label: "Standard" },
                  { value: "core", label: "Core (dark card)" },
                ]}
                onChange={(value) => update({ core: value === "core" })}
              />
              <TextField
                label="Button text"
                required
                maxLength={howWeWorkLimits.buttonLabel}
                value={item.cta}
                onChange={(cta) => update({ cta })}
                placeholder="Choose Standard"
                hint="Links to the contact form."
              />
            </Row>
          </ListCard>
        );
      })}

      <AddButton
        label="Add plan"
        disabled={items.length >= howWeWorkLimits.plans}
        onClick={() => onChange([...items, emptyPlan()])}
      />
    </div>
  );
}

export function AllianceSideList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: HowWeWorkAllianceSideContent[];
  onChange: (items: HowWeWorkAllianceSideContent[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Team sides" count={items.length} max={howWeWorkLimits.sides} />

      {items.map((item, index) => {
        const update = (patch: Partial<HowWeWorkAllianceSideContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Side ${index + 1}`}
            title={item.title}
            thumb={item.image.src}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              required
              maxLength={howWeWorkLimits.sideTitle}
              value={item.title}
              onChange={(title) => update({ title })}
            />
            <TextArea
              label="Caption"
              required
              counter
              maxLength={howWeWorkLimits.sideCaption}
              rows={2}
              value={item.caption}
              onChange={(caption) => update({ caption })}
            />
            <ImageField
              label="Image"
              required
              value={item.image}
              onChange={(image) => update({ image })}
              onUploadingChange={onUploadingChange}
              onError={onError}
              previewClassName="aspect-[16/9] w-32"
            />
            <TagInput
              label="Tags"
              value={item.tags}
              onChange={(tags) => update({ tags })}
              max={howWeWorkLimits.sideTags}
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add side"
        disabled={items.length >= howWeWorkLimits.sides}
        onClick={() => onChange([...items, emptySide()])}
      />
    </div>
  );
}

export function StepListEditor({
  label,
  items,
  onChange,
}: {
  label: string;
  items: HowWeWorkStepContent[];
  onChange: (items: HowWeWorkStepContent[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label={label} count={items.length} max={howWeWorkLimits.steps} />

      {items.map((item, index) => {
        const update = (patch: Partial<HowWeWorkStepContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`${label.replace(/s$/, "")} ${index + 1}`}
            title={item.title}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              required
              maxLength={howWeWorkLimits.stepTitle}
              value={item.title}
              onChange={(title) => update({ title })}
            />
            <TextArea
              label="Description"
              required
              counter
              maxLength={howWeWorkLimits.stepDescription}
              rows={2}
              value={item.description}
              onChange={(description) => update({ description })}
            />
          </ListCard>
        );
      })}

      <AddButton
        label={`Add ${label.replace(/s$/, "").toLowerCase()}`}
        disabled={items.length >= howWeWorkLimits.steps}
        onClick={() => onChange([...items, emptyStep()])}
      />
    </div>
  );
}

export function ResponsePointList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: HowWeWorkResponsePointContent[];
  onChange: (items: HowWeWorkResponsePointContent[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Response points" count={items.length} max={howWeWorkLimits.points} />

      {items.map((item, index) => {
        const update = (patch: Partial<HowWeWorkResponsePointContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Point ${index + 1}`}
            title={item.title}
            thumb={item.image?.src}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="Label (optional)"
                maxLength={howWeWorkLimits.pointLabel}
                value={item.label ?? ""}
                onChange={(label) => update({ label })}
                placeholder="L1"
                hint="Leave empty to use the point number."
              />
              <TextField
                label="Title"
                required
                maxLength={howWeWorkLimits.pointTitle}
                value={item.title}
                onChange={(title) => update({ title })}
              />
            </Row>
            <TextArea
              label="Description"
              required
              counter
              maxLength={howWeWorkLimits.pointDescription}
              rows={2}
              value={item.description}
              onChange={(description) => update({ description })}
            />
            <ImageField
              label="Image (optional)"
              value={item.image ?? emptyMedia()}
              onChange={(image) => update({ image })}
              onUploadingChange={onUploadingChange}
              onError={onError}
              previewClassName="aspect-[4/3] w-28"
              hint="Optional."
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add response point"
        disabled={items.length >= howWeWorkLimits.points}
        onClick={() => onChange([...items, emptyPoint()])}
      />
    </div>
  );
}

export function FaqListEditor({
  items,
  onChange,
}: {
  items: HowWeWorkFaqContent[];
  onChange: (items: HowWeWorkFaqContent[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="FAQ items" count={items.length} max={howWeWorkLimits.faqs} />

      {items.map((item, index) => {
        const update = (patch: Partial<HowWeWorkFaqContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Question ${index + 1}`}
            title={item.question}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Question"
              required
              maxLength={howWeWorkLimits.faqQuestion}
              value={item.question}
              onChange={(question) => update({ question })}
            />
            <TextArea
              label="Answer"
              required
              counter
              maxLength={howWeWorkLimits.faqAnswer}
              rows={3}
              value={item.answer}
              onChange={(answer) => update({ answer })}
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add question"
        disabled={items.length >= howWeWorkLimits.faqs}
        onClick={() => onChange([...items, emptyFaq()])}
      />
    </div>
  );
}
