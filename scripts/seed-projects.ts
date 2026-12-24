/**
 * Adds the six showcase projects from the Figma design ("Works(new)"), with their artwork in
 * public/images/work. Projects whose slug already exists are left alone, so admin edits survive.
 *
 *   npm run db:seed:projects
 */
import path from "node:path";
import sharp from "sharp";
import { connectDB, disconnectDB } from "../server/config/db";
import { Project } from "../server/models/Project";
import { createSchema, derivedFields } from "../server/routes/admin/projects";
import { logger } from "../server/utils/logger";

type Showcase = {
  slug: string;
  title: string;
  hero: [title: string, accent: string];
  summary: string;
  sector: string;
  sectorKey: string;
  caseType: string;
  categories: string[];
  heroTags: string[];
  tags: string[];
  resultLine: string;
  coverAlt: string;
  /** Alt text per image, in page order (01.webp, 02.webp, …). */
  images: string[];
  /** 1-based numbers of the images shown at half width. */
  half?: number[];
};

const showcases: Showcase[] = [
  {
    slug: "averix",
    title: "Averix: a brand that moves beyond",
    hero: ["A brand built", "to move beyond."],
    summary:
      "One mark, one violet and one line. The Averix identity runs from the logo grid to packaging, signage, stage and merchandise.",
    sector: "Hard-tech company",
    sectorKey: "Hard-tech",
    caseType: "Brand programme",
    categories: ["Brand strategy", "Visual & motion"],
    heroTags: ["Logo Design", "VI System", "Packaging"],
    tags: ["Positioning", "Visual identity"],
    resultLine: "One identity at every touchpoint",
    coverAlt: "Averix logo over a portrait of a woman in clear glasses and a dark hood",
    images: [
      "Averix logo over a close portrait of a woman wearing clear glasses",
      "Construction grid of the Averix logo with measurements",
      "Averix colour system: violet, dark violet-black, lavender and white",
      "Black and violet Averix business cards",
      "Averix sign with the brand pattern on a building",
      "Averix stationery: notebook, phone, cards and lanyard",
      "Stage screen with the Averix logo and the line “Move beyond.”",
      "Averix packaging: boxes, tape and tissue paper",
      "Averix merchandise: jacket, tote bag, cap, bottle and lanyard",
    ],
    half: [4, 5],
  },
  {
    slug: "orbita",
    title: "Orbita: a pet brand in motion",
    hero: ["A pet brand", "in its own orbit."],
    summary:
      "Orbita is a pet food brand with a planet for a mark. A bold yellow system carries it across billboards, stickers, app and web.",
    sector: "Pet food brand",
    sectorKey: "Hard-tech",
    caseType: "Brand programme",
    categories: ["Brand strategy", "Visual & motion"],
    heroTags: ["Logo Design", "VI System", "Campaign"],
    tags: ["Visual identity", "Campaign"],
    resultLine: "Go beyond",
    coverAlt: "Orbita logo over a person greeting a dog on sunlit yellow steps",
    images: [
      "Orbita logo over a person greeting a dog on sunlit yellow steps",
      "Orbita brand story and yellow logo on black",
      "Orbita billboards reading “Go beyond” and “Built to explore”",
      "Three Orbita stickers with dogs and brand slogans",
      "Orbita logo over a golden dog with its fur in the wind",
      "Orbita booklet, app icon and a close-up of the logo on yellow packaging",
      "Orbita website open on a laptop",
      "Orbita closing panel beside a dog standing on a beach",
    ],
  },
  {
    slug: "patagonia",
    title: "Patagonia: built for the wild",
    hero: ["Built for the wild,", "made to be worn longer."],
    summary:
      "An outdoor identity study: forest greens, a Fitz Roy orange and mountain photography, applied from gear to stationery and web.",
    sector: "Outdoor brand",
    sectorKey: "Hard-tech",
    caseType: "Brand programme",
    categories: ["Brand strategy", "Content"],
    heroTags: ["Art Direction", "VI System", "Merchandise"],
    tags: ["Visual identity", "Storytelling"],
    resultLine: "Wear it longer",
    coverAlt: "Patagonia logo over the Fitz Roy peaks at sunrise",
    images: [
      "Patagonia logo over the Fitz Roy peaks at sunrise",
      "“Built for the wild.” brand story and Patagonia logo",
      "Two hikers on a trail below snow-covered mountains",
      "Patagonia colour system: forest green, oatmeal cream and Fitz Roy orange",
      "“Wear it longer.” with three Patagonia bottles",
      "Patagonia logo over a climber on a ridge at dusk",
      "Patagonia jacket, bottle, stationery, backpack and website on a laptop",
      "Patagonia logo over a hiker in a blue jacket and cap",
      "“See you outside.” beside a green backpack on a rocky shore",
    ],
  },
  {
    slug: "veyra-ai",
    title: "Veyra AI: intelligence, made useful",
    hero: ["Intelligence,", "made useful."],
    summary:
      "Veyra AI helps teams turn complex information into decisions they can explain. The identity makes applied AI feel clear and human.",
    sector: "Applied AI company",
    sectorKey: "AI",
    caseType: "Brand programme",
    categories: ["Brand strategy", "Visual & motion", "Content"],
    heroTags: ["Logo Design", "VI System", "Design System"],
    tags: ["Positioning", "Visual identity"],
    resultLine: "Build what matters",
    coverAlt: "Veyra AI logo over layered arches in violet, orange and blue",
    images: [
      "Veyra AI logo over layered arches in violet, orange and blue",
      "“Intelligence, made useful.” brand story and Veyra AI logo",
      "Veyra AI identity board: logo, colours, app icon, type and signage",
      "Veyra AI colour system: midnight ink, electric violet, coral glow and more",
      "“Build with confidence.” above a blue-to-orange gradient",
      "Veyra AI logo over flowing blue and orange lines on black",
      "Veyra AI tote bag, billboard, phone screen and brand cards",
      "Veyra AI logo over a glossy black android head in profile",
      "“Build what matters.” beside a glowing violet hardware unit",
    ],
  },
  {
    slug: "syntho",
    title: "Syntho: crunch into color",
    hero: ["A cereal shelf,", "crunched into color."],
    summary:
      "Three flavours, three characters and one bright world. Syntho’s packaging and campaign share the same illustrated story.",
    sector: "Food brand",
    sectorKey: "Hard-tech",
    caseType: "Visual & motion",
    categories: ["Visual & motion", "Content"],
    heroTags: ["Packaging", "Illustration", "Campaign"],
    tags: ["Packaging", "Campaign"],
    resultLine: "A better kind of crunch",
    coverAlt: "Syntho honey almond cereal box beside a bowl of cereal and honey",
    images: [
      "Syntho honey almond cereal box beside a bowl of cereal and honey",
      "“A better kind of crunch.” brand story and Syntho logo on blue",
      "Syntho boxes in strawberry vanilla, blueberry oat and honey almond",
      "Syntho colour system: blueberry blue, strawberry pink and honey gold",
      "“Toasted to a golden crunch.” with a Syntho box in a tote bag",
      "Illustrated Syntho poster reading “Crunch into color.”",
      "Honey almond Syntho cereal with a blue bowl and a jar of honey",
      "Strawberry vanilla Syntho box beside a bowl of pink cereal",
      "“Start with a crunch.” beside a blueberry oat Syntho box",
    ],
  },
  {
    slug: "dayshift",
    title: "Dayshift: make room for good days",
    hero: ["Make room", "for good days."],
    summary:
      "Dayshift is an independent festival of everyday creativity. One set of shapes carries it from badges and cups to stage and city.",
    sector: "Creative festival",
    sectorKey: "Hard-tech",
    caseType: "Launch event",
    categories: ["Events", "Visual & motion"],
    heroTags: ["Event Identity", "Wayfinding", "Merchandise"],
    tags: ["Event identity", "Wayfinding"],
    resultLine: "Make the ordinary extraordinary",
    coverAlt: "Dayshift table sign with colourful shapes beside a vase of yellow flowers",
    images: [
      "Dayshift poster: “Make room for good days.” with a geometric pattern",
      "Dayshift table sign with colourful shapes beside a vase of flowers",
      "Hands holding a Dayshift attendee badge",
      "Visitor carrying a Dayshift tote bag",
      "Dayshift paper cup on a desk",
      "Dayshift banners above a seated crowd",
      "Outdoor Dayshift stage with a speaker, musicians and an audience",
      "Dayshift towers and flags outside a modern building",
      "Dayshift shapes applied to a glass roof",
      "Staircase covered in Dayshift colours with visitors walking up",
      "“Make every day extraordinary.” on orange",
    ],
    half: [3, 4],
  },
];

async function buildInput(item: Showcase, order: number) {
  const folder = `/images/work/${item.slug}`;
  const gallery = await Promise.all(
    item.images.map(async (alt, index) => {
      const src = `${folder}/${String(index + 1).padStart(2, "0")}.webp`;
      const { width, height } = await sharp(path.join(process.cwd(), "public", src)).metadata();
      return { src, alt, width, height, span: item.half?.includes(index + 1) ? "half" : "full" };
    }),
  );

  return createSchema.parse({
    title: item.title,
    slug: item.slug,
    summary: item.summary,
    order,
    content: {
      heroTitle: item.hero[0],
      heroAccent: item.hero[1],
      sector: item.sector,
      sectorKey: item.sectorKey,
      caseType: item.caseType,
      categories: item.categories,
      tags: item.tags,
      resultLine: item.resultLine,
      cover: { src: `${folder}/cover.webp`, alt: item.coverAlt },
      imageTags: ["Logo Design", "VI System", "Icon & Graphic System"],
      heroTags: item.heroTags,
      gallery,
    },
  });
}

async function main() {
  const inputs = await Promise.all(showcases.map((item, index) => buildInput(item, index + 1)));
  await connectDB();

  try {
    for (const input of inputs) {
      if (await Project.exists({ slug: input.slug })) {
        logger.info(`Skipped ${input.slug}: it already exists`);
        continue;
      }
      await Project.create({ ...input, ...derivedFields(input.content) });
      logger.info(`Added ${input.slug} with ${input.content.gallery.length} images`);
    }
  } finally {
    await disconnectDB();
  }
}

main().catch((error) => {
  logger.error("Project seed failed", error);
  process.exit(1);
});
