import mongoose, { Schema } from "mongoose";
import type { ActivityProviderSummary } from "@vaibhav-portfolio/shared";

export interface ActivityCacheDocument {
  cacheKey: string;
  provider: "github" | "leetcode";
  localDate: string;
  payload: ActivityProviderSummary;
  fetchedAt: Date;
  expiresAt: Date;
}

const activityCacheSchema = new Schema<ActivityCacheDocument>(
  {
    cacheKey: { type: String, required: true, unique: true, index: true },
    provider: { type: String, required: true, enum: ["github", "leetcode"] },
    localDate: { type: String, required: true },
    payload: { type: Schema.Types.Mixed, required: true },
    fetchedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
  },
  {
    versionKey: false,
  }
);

export const ActivityCacheModel =
  (mongoose.models.ActivityCache as mongoose.Model<ActivityCacheDocument> | undefined) ??
  mongoose.model<ActivityCacheDocument>("ActivityCache", activityCacheSchema);
