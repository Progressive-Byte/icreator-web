import { model, Schema, type InferSchemaType } from "mongoose";

const servicesPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "services-page" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type ServicesPageDocument = InferSchemaType<typeof servicesPageSchema>;

export const ServicesPage = model("ServicesPage", servicesPageSchema);
