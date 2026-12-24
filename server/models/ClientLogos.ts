import { model, Schema, type InferSchemaType } from "mongoose";

const clientLogosSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "client-logos" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type ClientLogosDocument = InferSchemaType<typeof clientLogosSchema>;

export const ClientLogos = model("ClientLogos", clientLogosSchema);
