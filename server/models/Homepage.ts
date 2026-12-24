import { model, Schema, type InferSchemaType } from "mongoose";

const homepageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "homepage" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type HomepageDocument = InferSchemaType<typeof homepageSchema>;

export const Homepage = model("Homepage", homepageSchema);
