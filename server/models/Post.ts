import { model, Schema, type InferSchemaType } from "mongoose";

const postSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 320 },
    content: { type: String, required: true },
    coverImage: { type: String },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    publishedAt: { type: Date, default: () => new Date(), index: true },
  },
  { timestamps: true },
);

export type PostDocument = InferSchemaType<typeof postSchema>;

export const Post = model("Post", postSchema);
