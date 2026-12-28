import Image from "next/image";
import type { Project } from "@/content/projects";
import { CoursesScene, ChatScene, GymScene } from "./Scenes";
import { Slideshow } from "./Slideshow";
import s from "./scenes.module.css";

const scenes = { gym: GymScene, chat: ChatScene, courses: CoursesScene };

/** A project's picture. It fills its space to the edges: real screenshots, or a drawn screen. */
export function Picture({ project, wide }: { project: Project; wide?: boolean }) {
  const Scene = project.scene && scenes[project.scene];
  return (
    <div className={`${s.frame} ${wide ? s.wide : Scene ? "" : s.screen}`}>
      {Scene ? (
        <div role="img" aria-label={`Illustration of ${project.name}`} className={s.fill}>
          <Scene />
        </div>
      ) : (
        project.screenshots && (wide ? (
          <div className={`${s.fill} ${s.collage}`}>
            {[...project.screenshots, ...project.screenshots].map((shot, i) => (
              <Image key={i} src={shot.src} alt={i < project.screenshots!.length ? shot.alt : ""} loading="eager" />
            ))}
          </div>
        ) : (
          <Slideshow shots={project.screenshots} />
        ))
      )}
    </div>
  );
}
