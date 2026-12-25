import { model, Schema, type InferSchemaType } from "mongoose";

const contactPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "contact-page" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type ContactPageDocument = InferSchemaType<typeof contactPageSchema>;

export const ContactPage = model("ContactPage", contactPageSchema);
