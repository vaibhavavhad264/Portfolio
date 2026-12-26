import mongoose, { Schema } from "mongoose";
import type { ProjectItem } from "@vaibhav-portfolio/shared";

const projectSchema = new Schema<ProjectItem>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    stage: { type: String, required: true },
    shortDescription: { type: String, required: true },
    problemStatement: { type: String, required: true },
    technicalDecision: { type: String, required: true },
    visibleTechnologies: { type: [String], required: true },
    technologies: { type: [String], required: true },
    repositoryUrl: { type: String, required: true },
    demoUrl: { type: String, required: false },
    demoNote: { type: String, required: false },
    featured: { type: Boolean, required: true, default: false },
    sortOrder: { type: Number, required: true },
    visualType: {
      type: String,
      required: true,
      enum: [
        "screenshot",
        "interactup-svg",
        "wyzer-svg",
        "car-rental-svg",
        "campuscare-svg",
        "rento-svg",
      ],
    },
    screenshotPath: { type: String, required: false },
    screenshotAlt: { type: String, required: false },
    relatedProjectSlug: { type: String, required: false },
    caseStudy: {
      architecture: { type: String, required: true },
      verifiedHighlights: { type: [String], required: true },
      scopeNote: { type: String, required: true },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const ProjectModel =
  (mongoose.models.Project as mongoose.Model<ProjectItem> | undefined) ??
  mongoose.model<ProjectItem>("Project", projectSchema);
