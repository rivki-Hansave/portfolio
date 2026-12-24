import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Slabs } from "@/components/Slabs";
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
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <header style={{ backgroundColor: project.ground }}>
        <div className="wrap grid items-center gap-8 py-12 md:grid-cols-[1.1fr_1fr] md:py-16">
          <div>
            <p>{project.context}</p>
            <h1 className="mt-2 text-[2.6rem] leading-[1.05] font-bold text-balance sm:text-5xl">{project.name}</h1>
            <p className="mt-6 max-w-lg text-lg">{project.summary}</p>
            {project.links && (
              <div className="mt-8 flex flex-wrap gap-4">
                {project.links.map((link) => (
                  <a key={link.href} className="button hover:bg-white" href={link.href}>{link.label}</a>
                ))}
              </div>
            )}
          </div>
          <Slabs layers={project.layers} className="mx-auto w-full max-w-sm" />
        </div>
      </header>

      <div className="wrap py-16 sm:py-24">
        <h2 className="text-4xl font-bold">What I built</h2>
        <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {project.built.map((item) => (
            <li key={item.title}>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-2 max-w-md">{item.text}</p>
            </li>
          ))}
        </ul>
        <h2 className="mt-16 text-3xl font-bold">Built with</h2>
        <p className="mt-3 text-xl">{project.stack.join(", ")}</p>
        <p className="mt-16 border-t-2 border-ink pt-6 text-xl">
          Next project:{" "}
          <Link className="font-bold underline underline-offset-4 hover:text-cobalt" href={`/projects/${next.slug}`}>
            {next.name}
          </Link>
        </p>
      </div>
    </article>
  );
}
