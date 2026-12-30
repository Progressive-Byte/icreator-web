import { model, Schema, type InferSchemaType } from "mongoose";
import { serviceTones } from "../../types/content";

const serviceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    order: { type: Number, default: 0 },
    title: { type: String, required: true, trim: true },
    shortTitle: { type: String, required: true, trim: true },
    exploreLabel: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    // Empty only when the card uses the photo design.
    art: { type: String, default: "" },
    cardStyle: { type: String, enum: ["art", "cover"] },
    cardImage: { type: String, default: "" },
    cardFocus: { type: Schema.Types.Mixed, default: undefined },
    shortDescription: { type: String, default: "" },
    onHomepage: { type: Boolean },
    homepageLink: { type: String, default: "" },
    // No default: a service without a saved choice follows its homepage link (services-content.ts).
    pageLink: { type: String },
    tone: { type: String, enum: serviceTones, required: true },
    chips: { type: [String], default: [] },
    recent: {
      project: { type: String, default: "" },
      company: { type: String, default: "" },
      thumb: { type: String, default: "" },
      thumbCrop: { type: Schema.Types.Mixed, default: undefined },
    },
    // The full /services/[slug] content (see ServiceDetailContent in types/content.ts).
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type ServiceDocument = InferSchemaType<typeof serviceSchema>;

export const Service = model("Service", serviceSchema);
