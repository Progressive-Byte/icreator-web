import { model, Schema, type InferSchemaType } from "mongoose";

const translationsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "zh-hant" },
    // A list, because English sentences contain dots and cannot be field names in MongoDB.
    entries: {
      type: [
        new Schema(
          {
            source: { type: String, required: true },
            text: { type: String, required: true },
            // Carried over from an older English text; hidden from visitors until it is checked.
            review: { type: Boolean },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
  },
  { timestamps: true },
);

export type TranslationsDocument = InferSchemaType<typeof translationsSchema>;

export const Translations = model("Translations", translationsSchema);
