import type { ComponentType } from "react";
import type { DiagramId } from "@/content/types";
import { LectureRetrievalArchitecture } from "./LectureRetrievalArchitecture";
import { StatusWatchArchitecture } from "./StatusWatchArchitecture";

export const diagrams: Record<DiagramId, { component: ComponentType; minWidth: number }> = {
  "statuswatch-architecture": { component: StatusWatchArchitecture, minWidth: 720 },
  "lecture-retrieval-architecture": {
    component: LectureRetrievalArchitecture,
    minWidth: 680,
  },
};
