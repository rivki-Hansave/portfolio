import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Slabs } from "@/components/Slabs";
import { Slideshow } from "@/components/Slideshow";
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
          <h1 className="text-4xl leading-tight font-semibold sm:text-6xl">{project.name}</h1>
          <p className="mt-2 text-white/80">{project.context}</p>
          <p className="mt-5 max-w-xl text-lg">{project.summary}</p>
          {project.links?.map((link) => (
            <a key={link.href} className="button mt-7 mr-3 border-white hover:bg-white hover:text-ink" href={link.href} target="_blank" rel="noopener">
              {link.label}
            </a>
          ))}
        </>
      }
    >
      <div
        style={{ backgroundColor: project.ground }}
        className="flex min-h-72 items-center justify-center rounded-xl p-[6%] sm:min-h-96"
      >
        <Slabs layers={project.layers} className="h-full max-h-80 w-full" />
      </div>

      <h2 className="mt-16 text-3xl font-semibold">What I built</h2>
      <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {project.built.map((item) => (
          <li key={item.title}>
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="mt-1">{item.text}</p>
          </li>
        ))}
      </ul>

      {project.screenshots && (
        <>
          <h2 className="mt-16 text-3xl font-semibold">The platform</h2>
          <p className="mt-2 text-soft">{project.screenshotsNote}</p>
          <div
            style={{ backgroundColor: project.ground }}
            className="mt-8 flex items-center justify-center rounded-xl p-[6%]"
          >
            <Slideshow shots={project.screenshots} />
          </div>
        </>
      )}

      <h2 className="mt-16 text-2xl font-semibold">Built with</h2>
      <p className="mt-2 text-lg">{project.stack.join(", ")}</p>
      <p className="mt-16">
        {project.atWork ? "More from my experience:" : "Next project:"}{" "}
        <Link className="font-semibold underline underline-offset-4" href={`/projects/${next.slug}`}>
          {next.name}
        </Link>
      </p>
    </Shell>
  );
}
