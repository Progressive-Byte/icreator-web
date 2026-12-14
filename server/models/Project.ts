import { model, Schema, type InferSchemaType } from "mongoose";

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    summary: { type: String, required: true, trim: true, maxlength: 280 },
    description: { type: String, default: "" },
    content: { type: Schema.Types.Mixed, default: undefined },
    tech: { type: [String], default: [] },
    coverImage: { type: String },
    images: { type: [String], default: [] },
    liveUrl: { type: String },
    repoUrl: { type: String },
    featured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
    publishedAt: { type: Date, default: () => new Date() },
  },
  { timestamps: true },
);

export type ProjectDocument = InferSchemaType<typeof projectSchema>;

export const Project = model("Project", projectSchema);
