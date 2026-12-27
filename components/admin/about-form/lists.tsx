"use client";

import { checkColor } from "@/components/admin/editor/field-errors";
import { CountHeader, ListCard } from "@/components/admin/editor/ListCard";
import { PictureDesign, photoSketch } from "@/components/admin/editor/PictureDesign";
import {
  AddButton,
  ImageField,
  Row,
  TextArea,
  TextField,
  move,
} from "@/components/admin/project-form/fields";
import { aboutLimits } from "@/lib/content/about-content";
import { darkCardStyle } from "@/components/ui/service-surfaces";
import type { AboutBeliefContent, AboutOfficeContent, AboutTeamMemberContent } from "@/types";
import { emptyBelief, emptyMember, emptyOffice } from "./model";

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
            onChange={(value) => onChange(items.map((row, i) => (i === index ? value : row)))}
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
            thumb={item.cardStyle === "cover" ? item.photo : item.image.src}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Role"
              required
              maxLength={aboutLimits.memberRole}
              value={item.role}
              onChange={(role) => update({ role })}
              placeholder="Founder"
            />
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
            <PictureDesign
              label="Portrait design"
              value={item}
              onChange={update}
              options={{
                art: {
                  title: "Color background",
                  text: "A cut-out portrait on a color.",
                  sketch: <PortraitSketch background={item.color} />,
                },
                cover: {
                  title: "Full photo",
                  text: "A normal photo, shown as it is.",
                  sketch: <PortraitSketch background={photoSketch} />,
                },
              }}
              photoLabel="Photo"
              photoHint="A portrait photo, at least 700 px wide. It is cropped tall."
              photoPreviewClassName="aspect-[230/368] w-20"
              onUploadingChange={onUploadingChange}
              onError={onError}
            >
              <ImageField
                label="Cut-out portrait"
                required
                value={item.image}
                onChange={(image) => update({ image })}
                onUploadingChange={onUploadingChange}
                onError={onError}
                previewClassName="aspect-[230/368] w-20"
                hint="A PNG or WebP with a transparent background, so the color shows behind it."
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
            </PictureDesign>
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

/** A tiny portrait card on a color or a photo. */
function PortraitSketch({ background }: { background: string }) {
  return (
    <span aria-hidden className="flex h-24 items-end justify-center rounded-lg bg-white/[0.06] p-2">
      <span
        className="relative block h-full w-14 overflow-hidden rounded-md"
        style={{ background }}
      >
        <span className="absolute bottom-6 left-1/2 size-5 -translate-x-1/2 rounded-full bg-navy/85" />
        <span className="absolute -bottom-3 left-1/2 h-8 w-10 -translate-x-1/2 rounded-t-full bg-navy/85" />
      </span>
    </span>
  );
}

export function BeliefList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: AboutBeliefContent[];
  onChange: (items: AboutBeliefContent[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Cards" count={items.length} max={aboutLimits.beliefs} />

      {items.map((item, index) => {
        const update = (patch: Partial<AboutBeliefContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Card ${index + 1}`}
            title={item.title}
            thumb={item.cardStyle === "cover" ? item.photo : item.image.src}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <TextField
              label="Title"
              required
              maxLength={aboutLimits.beliefTitle}
              value={item.title}
              onChange={(title) => update({ title })}
            />
            <TextArea
              label="Text"
              required
              counter
              maxLength={aboutLimits.beliefText}
              rows={2}
              value={item.description}
              onChange={(description) => update({ description })}
            />
            <PictureDesign
              value={item}
              onChange={update}
              options={{
                art: {
                  title: "Color with floating image",
                  text: "A small transparent picture above the text.",
                  sketch: <BeliefSketch />,
                },
                cover: {
                  title: "Full photo",
                  text: "A photo fills the card. The text stays on top.",
                  sketch: <BeliefSketch photo />,
                },
              }}
              photoHint="A photo without text on it, at least 900 px wide. It is darkened behind the text so it stays readable."
              photoPreviewClassName="aspect-[4/5] w-24"
              onUploadingChange={onUploadingChange}
              onError={onError}
            >
              <ImageField
                label="Floating image"
                required
                showAlt={false}
                keepEdges
                value={item.image}
                onChange={(image) => update({ image })}
                onUploadingChange={onUploadingChange}
                onError={onError}
                previewClassName="aspect-square w-24 bg-[#05070C]"
                hint="A square PNG or WebP with a transparent background."
              />
            </PictureDesign>
          </ListCard>
        );
      })}

      <AddButton
        label="Add card"
        disabled={items.length >= aboutLimits.beliefs}
        onClick={() => onChange([...items, emptyBelief()])}
      />
    </div>
  );
}

function BeliefSketch({ photo }: { photo?: boolean }) {
  return (
    <span
      aria-hidden
      className="relative block h-24 overflow-hidden rounded-lg"
      style={
        photo
          ? {
              backgroundImage: `linear-gradient(0deg, rgba(2,12,19,0.9) 25%, rgba(2,12,19,0) 75%), ${photoSketch}`,
            }
          : darkCardStyle("belief")
      }
    >
      {photo ? null : (
        <span className="absolute top-3 left-3 size-8 rotate-12 rounded-lg border border-white/50 bg-white/25" />
      )}
      <span className="absolute bottom-7 left-3 h-2 w-16 rounded-full bg-white" />
      <span className="absolute bottom-3.5 left-3 h-1.5 w-24 rounded-full bg-white/60" />
    </span>
  );
}

export function OfficeList({
  items,
  onChange,
  onUploadingChange,
  onError,
}: {
  items: AboutOfficeContent[];
  onChange: (items: AboutOfficeContent[]) => void;
} & UploadHandlers) {
  return (
    <div className="flex flex-col gap-3">
      <CountHeader label="Offices" count={items.length} max={aboutLimits.offices} />

      {items.map((item, index) => {
        const update = (patch: Partial<AboutOfficeContent>) =>
          onChange(items.map((row, i) => (i === index ? { ...row, ...patch } : row)));

        return (
          <ListCard
            key={index}
            label={`Office ${index + 1}`}
            title={item.city}
            thumb={item.image.src}
            index={index}
            count={items.length}
            onMove={(to) => onChange(move(items, index, to))}
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          >
            <Row>
              <TextField
                label="City"
                required
                maxLength={aboutLimits.officeCity}
                value={item.city}
                onChange={(city) => update({ city })}
              />
              <TextField
                label="Phone"
                translate={false}
                maxLength={aboutLimits.officePhone}
                value={item.phone}
                onChange={(phone) => update({ phone })}
                hint="Empty hides it."
              />
            </Row>
            <TextArea
              label="Address"
              required
              maxLength={aboutLimits.officeAddress}
              rows={2}
              value={item.address}
              onChange={(address) => update({ address })}
              hint="Also used for the “Get directions” link."
            />
            <ImageField
              label="Photo"
              required
              value={item.image}
              onChange={(image) => update({ image })}
              onUploadingChange={onUploadingChange}
              onError={onError}
              previewClassName="aspect-[2/1] w-40"
              hint="A wide photo, at least 1200 px wide."
            />
          </ListCard>
        );
      })}

      <AddButton
        label="Add office"
        disabled={items.length >= aboutLimits.offices}
        onClick={() => onChange([...items, emptyOffice()])}
      />
    </div>
  );
}
