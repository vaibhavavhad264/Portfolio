import mongoose, { Schema } from "mongoose";

export interface ContactMessageDocument {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

const NINETY_DAYS_SECONDS = 90 * 24 * 60 * 60;

const contactMessageSchema = new Schema<ContactMessageDocument>(
  {
    name: { type: String, required: true, maxlength: 80 },
    email: { type: String, required: true, maxlength: 254 },
    message: { type: String, required: true, maxlength: 2000 },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
      expires: NINETY_DAYS_SECONDS,
    },
  },
  {
    versionKey: false,
  }
);

export const ContactMessageModel =
  (mongoose.models.ContactMessage as mongoose.Model<ContactMessageDocument> | undefined) ??
  mongoose.model<ContactMessageDocument>("ContactMessage", contactMessageSchema);
