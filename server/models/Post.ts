import { model, Schema, type InferSchemaType } from "mongoose";

const postSchema = new Schema(
  {
    // Copied from the first written language on every save, for the admin list and its search.
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    coverImage: { type: String, default: "" },
    /** Whether the cover is also shown at the top of the article. */
    showCover: { type: Boolean, default: true },
    /** The article in each language (see Post["versions"] in types/content.ts). */
    versions: { type: Schema.Types.Mixed, default: () => ({}) },
    status: { type: String, enum: ["draft", "published"], default: "draft", index: true },
    publishedAt: { type: Date, default: () => new Date(), index: true },
  },
  { timestamps: true },
);

export type PostDocument = InferSchemaType<typeof postSchema>;

export const Post = model("Post", postSchema);
