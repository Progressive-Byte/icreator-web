import { model, Schema, type InferSchemaType } from "mongoose";

const blogPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "blog-page" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type BlogPageDocument = InferSchemaType<typeof blogPageSchema>;

export const BlogPage = model("BlogPage", blogPageSchema);
