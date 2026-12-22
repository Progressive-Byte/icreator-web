import { model, Schema, type InferSchemaType } from "mongoose";

const howWeWorkPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "how-we-work" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type HowWeWorkPageDocument = InferSchemaType<typeof howWeWorkPageSchema>;

export const HowWeWorkPage = model("HowWeWorkPage", howWeWorkPageSchema);
