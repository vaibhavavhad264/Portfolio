import { PORTFOLIO_PROJECTS, type ProjectItem } from "@vaibhav-portfolio/shared";
import { isDatabaseReady } from "../config/db.js";
import { ProjectModel } from "../models/Project.js";

export interface ProjectsResult {
  projects: ProjectItem[];
  source: "database" | "fallback";
}

export interface ProjectRepository {
  findOrdered(): Promise<ProjectItem[]>;
}

const defaultRepository: ProjectRepository = {
  async findOrdered(): Promise<ProjectItem[]> {
    const docs = await ProjectModel.find({}, { _id: 0, createdAt: 0, updatedAt: 0 })
      .sort({ sortOrder: 1 })
      .lean();
    return docs as ProjectItem[];
  },
};

export async function getOrderedProjects(
  repo: ProjectRepository = defaultRepository,
  dbReady: () => boolean = isDatabaseReady
): Promise<ProjectsResult> {
  if (!dbReady()) {
    return { projects: PORTFOLIO_PROJECTS, source: "fallback" };
  }

  try {
    const docs = await repo.findOrdered();
    if (!Array.isArray(docs) || docs.length === 0) {
      return { projects: PORTFOLIO_PROJECTS, source: "fallback" };
    }
    return { projects: docs, source: "database" };
  } catch {
    return { projects: PORTFOLIO_PROJECTS, source: "fallback" };
  }
}
