import type { RequestHandler } from "express";
import { z } from "zod";
import {
  defaultServiceRecords,
  serviceLimits,
  slugifyServiceSlug,
} from "../../../lib/content/services-content";
import { serviceTones } from "../../../types/content";
import type { ServiceDetailContent } from "../../../types/content";
import { Service } from "../../models/Service";
import { cropSchema } from "../../utils/crop";
import { HttpError, sendSuccess } from "../../utils/http";
import { siteImage } from "../../utils/image";
import { toPublicServiceRecord, type StoredService } from "../../utils/service";

const line = (max: number) => z.string().trim().max(max);
const required = (max: number, label: string) =>
  z.string().trim().min(1, `${label} is required`).max(max);

const imageUrl = z
  .string()
  .trim()
  .min(1, "Every image needs a URL")
  .max(serviceLimits.mediaUrl)
  .refine((value) => /^(https?:\/\/|\/)/i.test(value), "Image URLs must start with https:// or /");

const optionalImageUrl = z
  .string()
  .trim()
  .max(serviceLimits.mediaUrl)
  .refine(
    (value) => value === "" || /^(https?:\/\/|\/)/i.test(value),
    "Image URLs must start with https:// or /",
  )
  .optional();

const slugValue = z
  .string()
  .trim()
  .toLowerCase()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens in the slug")
  .max(serviceLimits.slug);

const titleTuple = z.tuple([
  required(serviceLimits.sectionTitle, "Heading"),
  line(serviceLimits.sectionTitle),
]);

const stat = z.object({
  value: required(serviceLimits.factValue, "Stat value"),
  label: required(serviceLimits.factLabel, "Stat label"),
});

const detailPoint = z.object({
  title: required(serviceLimits.detailTitle, "Point title"),
  description: required(serviceLimits.detailDescription, "Point description"),
  image: optionalImageUrl,
  crop: cropSchema,
});

const momentItem = z.object({
  title: required(serviceLimits.detailTitle, "Card title"),
  description: required(serviceLimits.detailDescription, "Card description"),
  image: imageUrl,
  crop: cropSchema,
});

const featureSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("moments"),
    eyebrow: required(serviceLimits.eyebrow, "Feature eyebrow"),
    title: titleTuple,
    items: z.array(momentItem).max(serviceLimits.featureItems),
  }),
  z.object({
    kind: z.literal("channels"),
    eyebrow: required(serviceLimits.eyebrow, "Feature eyebrow"),
    title: titleTuple,
    groups: z
      .array(
        z.object({
          title: required(serviceLimits.detailTitle, "Group title"),
          caption: required(serviceLimits.detailDescription, "Group caption"),
          tags: z.array(required(serviceLimits.tag, "Tag")).max(serviceLimits.tags),
          image: optionalImageUrl,
        }),
      )
      .max(serviceLimits.groups),
    stats: z.array(stat).max(serviceLimits.stats),
  }),
  z.object({
    kind: z.literal("types"),
    eyebrow: required(serviceLimits.eyebrow, "Feature eyebrow"),
    title: titleTuple,
    stats: z.array(stat).max(serviceLimits.stats),
    items: z.array(detailPoint).max(serviceLimits.featureItems),
  }),
  z.object({
    kind: z.literal("system"),
    eyebrow: required(serviceLimits.eyebrow, "Feature eyebrow"),
    title: titleTuple,
  }),
  z.object({
    kind: z.literal("situations"),
    eyebrow: required(serviceLimits.eyebrow, "Feature eyebrow"),
    title: titleTuple,
    copy: required(serviceLimits.longCopy, "Feature copy"),
    items: z
      .array(
        z.object({
          title: required(serviceLimits.detailTitle, "Situation title"),
          description: required(serviceLimits.detailDescription, "Situation description"),
          includes: z
            .array(required(serviceLimits.includedItem, "Include item"))
            .max(serviceLimits.situationIncludes),
          badge: line(serviceLimits.eyebrow).optional(),
          featured: z.boolean().optional(),
        }),
      )
      .max(serviceLimits.situations),
  }),
]);

const fact = z.object({
  value: required(serviceLimits.factValue, "Fact value"),
  label: required(serviceLimits.factLabel, "Fact label"),
});

const serviceCase = z.object({
  company: required(serviceLimits.detailTitle, "Case company"),
  title: required(serviceLimits.detailTitle, "Case title"),
  tags: z.array(required(serviceLimits.tag, "Case tag")).max(serviceLimits.caseTags),
  result: required(serviceLimits.detailDescription, "Case result"),
  image: imageUrl,
  crop: cropSchema,
  alt: line(serviceLimits.alt),
});

const detailContentSchema = z.object({
  workCategory: required(serviceLimits.detailTitle, "Work category"),
  pill: required(serviceLimits.sectionTitle, "Hero pill"),
  hero: z.object({
    title: titleTuple,
    copy: required(serviceLimits.heroCopy, "Hero copy"),
    primary: required(serviceLimits.buttonLabel, "Primary button"),
    secondary: required(serviceLimits.buttonLabel, "Secondary button"),
    facts: z.tuple([fact, fact]),
    artSize: z.number().positive().max(2000).optional(),
  }),
  why: z.object({
    statement: required(serviceLimits.whyStatement, "Why statement"),
    muted: required(serviceLimits.whyMuted, "Why muted line"),
    points: z.array(detailPoint).max(serviceLimits.featureItems),
    maxWidth: z.number().positive().max(4000).optional(),
  }),
  included: z.object({
    eyebrow: line(serviceLimits.eyebrow).optional(),
    title: titleTuple.optional(),
    copy: required(serviceLimits.longCopy, "Included copy"),
    items: z.array(required(serviceLimits.includedItem, "Included item")).max(serviceLimits.includedItems),
  }),
  feature: featureSchema,
  process: z.object({
    title: titleTuple,
    pill: required(serviceLimits.sectionTitle, "Process pill"),
    steps: z.array(detailPoint).max(serviceLimits.processSteps),
  }),
  selectedWork: z.object({
    title: titleTuple,
    linkLabel: required(serviceLimits.buttonLabel, "Work link label"),
    limit: z.number().int().min(1).max(12).optional(),
    cases: z.array(serviceCase).max(serviceLimits.cases).optional(),
  }),
  testimonial: z.object({
    lead: required(serviceLimits.whyMuted, "Testimonial lead"),
    highlight: required(serviceLimits.whyStatement, "Testimonial highlight"),
    name: required(serviceLimits.shortTitle, "Testimonial name"),
    role: required(serviceLimits.shortTitle, "Testimonial role"),
  }),
  faqs: z
    .array(
      z.object({
        question: required(serviceLimits.faqQuestion, "FAQ question"),
        answer: required(serviceLimits.faqAnswer, "FAQ answer"),
      }),
    )
    .max(serviceLimits.faqs),
  pairs: z.object({
    note: required(serviceLimits.detailDescription, "Pairs note"),
    items: z
      .array(
        z.object({
          id: slugValue,
          description: required(serviceLimits.detailDescription, "Pair description"),
        }),
      )
      .max(serviceLimits.pairs),
  }),
  consult: z.object({
    title: titleTuple,
    copy: required(serviceLimits.heroCopy, "Consult copy"),
    service: required(serviceLimits.title, "Consult service"),
    button: required(serviceLimits.buttonLabel, "Consult button"),
    introWidth: z.number().positive().max(4000),
    gap: z.number().min(0).max(1000),
  }),
});

const serviceFields = {
  slug: slugValue.optional(),
  order: z.number().int().min(0).max(10_000).optional(),
  title: required(serviceLimits.title, "Title"),
  shortTitle: required(serviceLimits.shortTitle, "Short title"),
  exploreLabel: required(serviceLimits.exploreLabel, "Explore label"),
  description: required(serviceLimits.description, "Description"),
  art: siteImage(serviceLimits.mediaUrl),
  cardStyle: z.enum(["art", "cover"]).optional(),
  cardImage: siteImage(serviceLimits.mediaUrl).optional(),
  cardFocus: z
    .object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) })
    .optional(),
  shortDescription: line(serviceLimits.shortDescription).optional(),
  onHomepage: z.boolean().optional(),
  homepageLink: line(serviceLimits.homepageLink)
    .refine(
      (value) => value === "" || /^(https?:\/\/|\/)/i.test(value),
      "The homepage link must start with https:// or /",
    )
    .optional(),
  pageLink: line(serviceLimits.homepageLink)
    .refine(
      (value) => value === "" || /^(https?:\/\/|\/)/i.test(value),
      "The page to open must start with https:// or /",
    )
    .optional(),
  tone: z.enum(serviceTones),
  chips: z.array(required(serviceLimits.chip, "Chip")).max(serviceLimits.chips),
  recent: z.object({
    // Only the built-in card design shows these; the admin asks for them when it is used.
    project: z.string().trim().max(serviceLimits.recentProject),
    company: z.string().trim().max(serviceLimits.recentCompany),
    thumb: z.union([z.literal(""), imageUrl]),
    thumbCrop: cropSchema,
  }),
  content: detailContentSchema,
};

/** Each design needs its picture. Partial updates that leave the design alone skip this. */
function checkCardPicture(
  value: { art?: string; cardStyle?: "art" | "cover"; cardImage?: string },
  context: z.RefinementCtx,
) {
  if (value.cardStyle === "cover" && !value.cardImage) {
    context.addIssue({ code: "custom", path: ["cardImage"], message: "Add the cover photo" });
  } else if (value.cardStyle === "art" && !value.art) {
    context.addIssue({ code: "custom", path: ["art"], message: "Add the floating image" });
  }
}

export const createSchema = z.object(serviceFields).superRefine(checkCardPicture);
export const updateSchema = z.object(serviceFields).partial().superRefine(checkCardPicture);

function validationError(error: z.ZodError) {
  const message = error.issues
    .map((issue) => {
      const path = issue.path.join(".");
      return path ? `${path}: ${issue.message}` : issue.message;
    })
    .join("; ");
  return new HttpError(422, message, "VALIDATION_ERROR");
}

function isDuplicateKey(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === 11000;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export const listAdminServices: RequestHandler = async (req, res) => {
  const page = clamp(Number(req.query.page) || 1, 1, 10_000);
  const pageSize = clamp(Number(req.query.pageSize) || 20, 1, 100);
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  const filter: Record<string, unknown> = {};

  if (query) {
    const pattern = new RegExp(escapeRegex(query), "i");
    filter.$or = [
      { title: pattern },
      { slug: pattern },
      { shortTitle: pattern },
      { exploreLabel: pattern },
      { description: pattern },
      { chips: pattern },
    ];
  }

  const [docs, total] = await Promise.all([
    Service.find(filter)
      .sort({ order: 1, title: 1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .lean(),
    Service.countDocuments(filter),
  ]);

  sendSuccess(res, {
    items: docs.map((doc) => toPublicServiceRecord(doc as StoredService)),
    page,
    pageSize,
    total,
  });
};

export const getAdminService: RequestHandler = async (req, res) => {
  const service = await Service.findById(req.params.id).lean();

  if (!service) {
    throw new HttpError(404, "Service not found", "SERVICE_NOT_FOUND");
  }

  sendSuccess(res, toPublicServiceRecord(service as StoredService));
};

export const createService: RequestHandler = async (req, res) => {
  const parsed = createSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const { slug: rawSlug, content: rawContent, ...input } = parsed.data;
  const content = rawContent as ServiceDetailContent;
  const slug = rawSlug ?? slugifyServiceSlug(input.title);

  if (!slug) {
    throw new HttpError(422, "Could not derive a slug from the title", "VALIDATION_ERROR");
  }

  try {
    const service = await Service.create({ ...input, slug, content });
    sendSuccess(res, toPublicServiceRecord(service.toObject() as StoredService), 201);
  } catch (error) {
    if (isDuplicateKey(error)) {
      throw new HttpError(409, `A service with slug "${slug}" already exists`, "SLUG_TAKEN");
    }
    throw error;
  }
};

/** Copies the services the site shows by default into an empty database, so they can be edited. */
export const loadDefaultServices: RequestHandler = async (_req, res) => {
  if (await Service.exists({})) {
    throw new HttpError(409, "There are already services in the list", "SERVICES_EXIST");
  }

  const docs = defaultServiceRecords.map((record) => {
    const { _id, createdAt, updatedAt, ...data } = record;
    void [_id, createdAt, updatedAt];
    return data;
  });
  await Service.insertMany(docs);
  sendSuccess(res, { created: docs.length }, 201);
};

export const updateService: RequestHandler = async (req, res) => {
  const parsed = updateSchema.safeParse(req.body);

  if (!parsed.success) {
    throw validationError(parsed.error);
  }

  const service = await Service.findById(req.params.id);

  if (!service) {
    throw new HttpError(404, "Service not found", "SERVICE_NOT_FOUND");
  }

  const input = parsed.data;

  if (input.slug !== undefined) service.slug = input.slug;
  if (input.order !== undefined) service.order = input.order;
  if (input.title !== undefined) service.title = input.title;
  if (input.shortTitle !== undefined) service.shortTitle = input.shortTitle;
  if (input.exploreLabel !== undefined) service.exploreLabel = input.exploreLabel;
  if (input.description !== undefined) service.description = input.description;
  if (input.art !== undefined) service.art = input.art;
  if (input.cardStyle !== undefined) service.cardStyle = input.cardStyle;
  if (input.cardImage !== undefined) service.cardImage = input.cardImage;
  if (input.cardFocus !== undefined) service.cardFocus = input.cardFocus;
  if (input.shortDescription !== undefined) service.shortDescription = input.shortDescription;
  if (input.onHomepage !== undefined) service.onHomepage = input.onHomepage;
  if (input.homepageLink !== undefined) service.homepageLink = input.homepageLink;
  if (input.pageLink !== undefined) service.pageLink = input.pageLink;
  if (input.tone !== undefined) service.tone = input.tone;
  if (input.chips !== undefined) service.chips = input.chips;

  if (input.recent !== undefined) {
    service.recent = input.recent;
    service.markModified("recent");
  }

  if (input.content !== undefined) {
    service.content = input.content;
    // `content` is a Mixed path, so Mongoose only saves it when told it changed.
    service.markModified("content");
  }

  try {
    await service.save();
    sendSuccess(res, toPublicServiceRecord(service.toObject() as StoredService));
  } catch (error) {
    if (isDuplicateKey(error)) {
      throw new HttpError(409, `A service with slug "${service.slug}" already exists`, "SLUG_TAKEN");
    }
    throw error;
  }
};

export const deleteService: RequestHandler = async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);

  if (!service) {
    throw new HttpError(404, "Service not found", "SERVICE_NOT_FOUND");
  }

  sendSuccess(res, { id: String(service._id) });
};
