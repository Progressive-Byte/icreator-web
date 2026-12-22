"use client";

import type { ReactNode } from "react";
import {
  AddButton,
  ImageField,
  Row,
  RowActions,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { aboutLimits } from "@/lib/content/about-content";
import type { AboutTeamMemberContent } from "@/types";
import { emptyMember } from "./model";

type UploadHandlers = {
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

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

export function ParagraphList({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Paragraphs" count={items.length} max={aboutLimits.paragraphs} />

      {items.map((paragraph, index) => (
        <ListCard
          key={index}
          label={`Paragraph ${index + 1}`}
          index={index}
          count={items.length}
          onMove={(to) => onChange(move(items, index, to))}
          onRemove={() => onChange(items.filter((_, i) => i !== index))}
        >
          <TextArea
            label="Paragraph"
            required
            counter
            maxLength={aboutLimits.whoWeAreParagraph}
            rows={4}
            value={paragraph}
            onChange={(value) =>
              onChange(items.map((row, i) => (i === index ? value : row)))
            }
          />
        </ListCard>
      ))}

      <AddButton
        label="Add paragraph"
        disabled={items.length >= aboutLimits.paragraphs}
        onClick={() => onChange([...items, ""])}
      />
    </div>
  );
}

export function TeamMemberList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: AboutTeamMemberContent[];
  onChange: (items: AboutTeamMemberContent[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Team members" count={items.length} max={aboutLimits.teamMembers} />

      {items.map((item, index) => {
        const update = (patch: Partial<AboutTeamMemberContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Member ${index + 1}`}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="Role"
                required
                maxLength={aboutLimits.memberRole}
                value={item.role}
                onChange={(role) => update({ role })}
                placeholder="Founder"
              />
              <TextField
                label="Panel color"
                required
                maxLength={aboutLimits.memberColor}
                value={item.color}
                onChange={(color) => update({ color })}
                placeholder="#1872f8"
                hint="Hex color behind the portrait."
              />
            </Row>
            <TextField
              label="Tag"
              required
              maxLength={aboutLimits.memberTag}
              value={item.tag}
              onChange={(tag) => update({ tag })}
              placeholder="Your single point of contact"
            />
            <TextArea
              label="Bio"
              required
              counter
              maxLength={aboutLimits.memberBio}
              rows={2}
              value={item.bio}
              onChange={(bio) => update({ bio })}
            />
            <ImageField
              label="Portrait"
              required
              value={item.image}
              onChange={(image) => update({ image })}
              onUploadingChange={onUploadingChange}
              onError={onError}
              previewClassName="aspect-[230/368] w-20"
              hint="Use a transparent-background PNG or WebP. The panel color shows behind the portrait."
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add team member"
        disabled={items.length >= aboutLimits.teamMembers}
        onClick={() => onChange([...items, emptyMember()])}
      />
    </div>
  );
}
