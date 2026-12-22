import { model, Schema, type InferSchemaType } from "mongoose";

const prefooterPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "prefooter" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type PrefooterPageDocument = InferSchemaType<typeof prefooterPageSchema>;

export const PrefooterPage = model("PrefooterPage", prefooterPageSchema);
