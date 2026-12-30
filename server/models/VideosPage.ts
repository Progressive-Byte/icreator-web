import { model, Schema, type InferSchemaType } from "mongoose";

const videosPageSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true, default: "videos-page" },
    content: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true },
);

export type VideosPageDocument = InferSchemaType<typeof videosPageSchema>;

export const VideosPage = model("VideosPage", videosPageSchema);
