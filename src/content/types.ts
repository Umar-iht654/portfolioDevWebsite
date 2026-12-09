export type ProjectStatus = "Live" | "In progress" | "Completed";

/** Architecture diagrams available to case studies (see components/diagrams). */
export type DiagramId = "statuswatch-architecture" | "lecture-retrieval-architecture";

/** A block of content on a project's case-study page. */
export type CaseStudySection =
  | { kind: "text"; title: string; body: string[] }
  | { kind: "list"; title: string; intro?: string; items: string[] }
  | {
      kind: "definitions";
      title: string;
      intro?: string;
      items: { term: string; detail: string }[];
    }
  | {
      kind: "flow";
      title: string;
      intro?: string;
      flows: { name: string; steps: string[] }[];
    }
  | {
      kind: "challenges";
      title: string;
      items: { problem: string; solution: string }[];
    }
  | {
      kind: "diagram";
      title: string;
      intro?: string;
      diagram: DiagramId;
      /** Walkthrough matching the numbered markers in the diagram. */
      steps: string[];
    }
  | {
      kind: "gallery";
      title: string;
      intro?: string;
      images: {
        src: string;
        alt: string;
        caption: string;
        width: number;
        height: number;
      }[];
    };

/**
 * How prominently a project appears on the homepage:
 * - "featured": full-width flagship treatment
 * - "row": large preview with text alongside
 * - "card": compact half-width card, shown two per row
 */
export type ProjectDisplay = "featured" | "row" | "card";

export type Project = {
  slug: string;
  title: string;
  /** One-line description used under the title. */
  tagline: string;
  /** Short paragraph used on the homepage. */
  summary: string;
  /** e.g. "Personal project" or "BSc dissertation". */
  context: string;
  /** Optional collaborator / team credit shown alongside the context. */
  credit?: string;
  period: string;
  status: ProjectStatus;
  display: ProjectDisplay;
  /** Shown on in-progress projects to set expectations. */
  progressNote?: string;
  /** Optional result worth surfacing, e.g. a grade. */
  outcome?: string;
  /** Short stack shown on the homepage. */
  stack: string[];
  /** Full stack grouped by area, shown on the case-study page. */
  techStack: { area: string; items: string[] }[];
  links: { live?: string; github?: string };
  /**
   * Screenshot shown in the large preview frame.
   * Leave `src` undefined to show the placeholder. Put images in
   * /public/projects/ and set e.g. src: "/projects/statuswatch.png".
   */
  preview: { src?: string; alt: string };
  caseStudy: CaseStudySection[];
};
