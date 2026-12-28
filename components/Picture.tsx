import type { Project } from "@/content/projects";
import { ChatPhone } from "./ChatPhone";
import { Slideshow } from "./Slideshow";

/** What there is to show of a project: a conversation, screenshots, or nothing yet. */
export function Picture({ project }: { project: Project }) {
  if (project.chat) return <ChatPhone messages={project.chat} />;
  if (project.screenshots) return <Slideshow shots={project.screenshots} />;
  return null;
}
