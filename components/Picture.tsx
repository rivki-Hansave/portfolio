import type { Project } from "@/content/projects";
import { Slabs } from "./Slabs";
import { Slideshow } from "./Slideshow";

/** A project's picture: its screenshots on a laptop, or its layers when there are none yet. */
export function Picture({ project }: { project: Project }) {
  if (project.screenshots) return <Slideshow shots={project.screenshots} />;
  return <Slabs layers={project.layers} className="h-full max-h-80 w-full" />;
}
