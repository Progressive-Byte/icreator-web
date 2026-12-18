import { model, Schema, type InferSchemaType } from "mongoose";

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true, trim: true, maxlength: 280 },
    // Everything the case-study page renders (see ProjectContent in types/content.ts).
    content: { type: Schema.Types.Mixed, default: undefined },
    coverImage: { type: String },
    // Derived from `content` on every save, for search and older readers:
    // challenge description, card tags, and every case-study image.
    description: { type: String, default: "" },
    tech: { type: [String], default: [] },
    images: { type: [String], default: [] },
    featured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
    publishedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true },
);

export type ProjectDocument = InferSchemaType<typeof projectSchema>;

export const Project = model("Project", projectSchema);
