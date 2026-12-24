"use client";

import { checkColor } from "@/components/admin/editor/field-errors";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import {
  AddButton,
  ImageField,
  Row,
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
            title={paragraph}
          index={index}
          count={items.length}
          onMove={(to) => onChange(move(items, index, to))}
          onRemove={() => onChange(items.filter((_, i) => i !== index))}
        >
          <TextArea
            label="Text"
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
            title={item.role}
            thumb={item.image.src}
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
                label="Background color"
                check={checkColor}
                required
                maxLength={aboutLimits.memberColor}
                value={item.color}
                onChange={(color) => update({ color })}
                placeholder="#1872f8"
                hint="A color code, e.g. #1872f8."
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
