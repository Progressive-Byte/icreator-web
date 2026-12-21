"use client";

import {
  AddButton,
  ImageField,
  Row,
  RowActions,
  SelectField,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { homepageLimits } from "@/lib/content/homepage";
import type { HomepageReview } from "@/types";
import { emptyMedia, emptyReview, starOptions } from "./model";

type ReviewListProps = {
  items: HomepageReview[];
  onChange: (items: HomepageReview[]) => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

function ReviewEditor({
  review,
  index,
  count,
  onChange,
  onMove,
  onRemove,
  onUploadingChange,
  onError,
}: {
  review: HomepageReview;
  index: number;
  count: number;
  onChange: (review: HomepageReview) => void;
  onMove: (to: number) => void;
  onRemove: () => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
}) {
  const update = (patch: Partial<HomepageReview>) => onChange({ ...review, ...patch });

  return (
    <div className="flex items-start gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-white">Review {index + 1}</span>
          <RowActions index={index} count={count} onMove={onMove} onRemove={onRemove} />
        </div>

        <Row>
          <TextField
            label="Name"
            value={review.name}
            onChange={(name) => update({ name })}
            maxLength={homepageLimits.reviewName}
            required
          />
          <TextField
            label="Designation"
            value={review.role}
            onChange={(role) => update({ role })}
            maxLength={homepageLimits.reviewRole}
            required
          />
        </Row>

        <SelectField
          label="Star rating"
          value={String(review.rating)}
          onChange={(value) => update({ rating: Number(value) })}
          options={starOptions}
          required
        />

        <TextArea
          label="Review text"
          value={review.quote}
          onChange={(quote) => update({ quote })}
          maxLength={homepageLimits.reviewQuote}
          required
          counter
          rows={4}
        />

        <ImageField
          label="Client image"
          hint="Optional. If empty, the client's initials are shown instead."
          value={review.image ?? emptyMedia()}
          onChange={(image) => update({ image })}
          onUploadingChange={onUploadingChange}
          onError={onError}
          previewClassName="size-16 rounded-full"
        />
      </div>
    </div>
  );
}

export function ReviewList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: ReviewListProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="flex justify-between gap-3 text-[13px] font-medium text-mist">
        Reviews
        <span className="text-[12px] font-normal tabular-nums text-white/40">
          {items.length}/{homepageLimits.reviews}
        </span>
      </span>

      {items.map((review, index) => (
        <ReviewEditor
          key={index}
          review={review}
          index={index}
          count={items.length}
          onChange={(next) => onChange(items.map((row, i) => (i === index ? next : row)))}
          onMove={(to) => onChange(move(items, index, to))}
          onRemove={() => onChange(items.filter((_, i) => i !== index))}
          onUploadingChange={onUploadingChange}
          onError={onError}
        />
      ))}

      <AddButton
        label="Add review"
        disabled={items.length >= homepageLimits.reviews}
        onClick={() => onChange([...items, emptyReview()])}
      />
    </div>
  );
}
