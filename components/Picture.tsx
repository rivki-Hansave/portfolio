import type { Project } from "@/content/projects";
import { Slabs } from "./Slabs";
import { Slideshow } from "./Slideshow";

/** A project's picture: its screenshots, or a drawing of its layers when there are none yet. */
export function Picture({ project, large }: { project: Project; large?: boolean }) {
  return (
    <div
      style={{ backgroundColor: project.ground }}
      className={`flex items-center justify-center ${large ? "min-h-80 p-[5%] sm:min-h-[34rem]" : "aspect-square p-[8%]"}`}
    >
      {project.screenshots ? (
        <Slideshow shots={project.screenshots} captions={large} />
      ) : (
        <Slabs layers={project.layers} className="h-full max-h-[26rem] w-full" />
      )}
    </div>
  );
}
