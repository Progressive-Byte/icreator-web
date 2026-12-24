import { model, Schema, type InferSchemaType } from "mongoose";

const aboutPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "about" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type AboutPageDocument = InferSchemaType<typeof aboutPageSchema>;

export const AboutPage = model("AboutPage", aboutPageSchema);
