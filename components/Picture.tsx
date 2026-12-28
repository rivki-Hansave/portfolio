import Image from "next/image";
import type { Project } from "@/content/projects";
import { Slabs } from "./Slabs";

/** A project's picture: its first screenshot on a laptop, or its layers when there is none yet. */
export function Picture({ project, priority }: { project: Project; priority?: boolean }) {
  const shot = project.screenshots?.[0];
  if (!shot) return <Slabs layers={project.layers} className="h-full max-h-80 w-full" />;
  return (
    <div className="w-full max-w-xl">
      <div className="mx-[7%] rounded-t-xl bg-ink p-[1.6%]">
        <Image src={shot.src} alt={shot.alt} priority={priority} className="w-full rounded-sm" />
      </div>
      <div className="h-3 rounded-b-xl bg-white shadow-[0_18px_30px_-12px_rgb(20_22_58/0.35)]" />
    </div>
  );
}
