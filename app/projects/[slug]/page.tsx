import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { findProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();
  const group = projects.filter((p) => p.atWork === project.atWork);
  const next = group[(group.indexOf(project) + 1) % group.length];

  return (
    <Shell
      intro={
        <>
          <h1 className="text-5xl leading-tight sm:text-8xl">{project.name}</h1>
          <p className="mt-4 text-xl text-gold">{project.context}</p>
          <p className="mt-8 max-w-2xl text-xl text-white/85 sm:text-2xl">{project.summary}</p>
          {project.links?.map((link) => (
            <a key={link.href} className="button mt-10 mr-3" href={link.href} target="_blank" rel="noopener">
              {link.label}
            </a>
          ))}
        </>
      }
    >
      <figure>
        <Picture project={project} large />
        {project.screenshotsNote && <figcaption className="mt-4 text-soft">{project.screenshotsNote}</figcaption>}
      </figure>

      <h2 className="mt-24 text-4xl sm:text-6xl">What I built</h2>
      <ul className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2">
        {project.built.map((item) => (
          <li key={item.title} className="border-t border-line pt-6">
            <h3 className="text-2xl">{item.title}</h3>
            <p className="mt-2 text-soft">{item.text}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-24 text-4xl">Built with</h2>
      <p className="mt-4 text-xl">{project.stack.join(", ")}</p>
      <p className="mt-20">
        {project.atWork ? "More from my experience:" : "Next project:"}{" "}
        <Link className="textlink" href={`/projects/${next.slug}`}>
          {next.name}
        </Link>
      </p>
    </Shell>
  );
}
