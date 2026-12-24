import { model, Schema, type InferSchemaType } from "mongoose";

const showcasesPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "showcases" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type ShowcasesPageDocument = InferSchemaType<typeof showcasesPageSchema>;

export const ShowcasesPage = model("ShowcasesPage", showcasesPageSchema);
