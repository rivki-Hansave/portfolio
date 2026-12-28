import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HebrewTitle } from "@/components/HebrewTitle";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { T } from "@/components/T";
import { hebrew } from "@/content/hebrew";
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
          <h1 className="text-4xl leading-tight font-semibold sm:text-5xl"><T>{project.name}</T></h1>
          <p className="mt-2 text-white/75"><T>{project.context}</T></p>
          <p className="mt-5 max-w-xl"><T>{project.summary}</T></p>
          {project.links?.map((link) => (
            <a key={link.href} className="button mt-7 mr-3 hover:bg-white hover:text-ink" href={link.href} target="_blank" rel="noopener">
              <T>{link.label}</T>
            </a>
          ))}
        </>
      }
    >
      <HebrewTitle title={`${hebrew[project.name] ?? project.name} | רבקה הנסב`} />
      {project.chat && (
        <figure className="mb-16">
          <Picture project={project} />
          <figcaption className="mt-4 text-center text-sm text-soft">
            <T>{"An example conversation, drawn in the app's design."}</T>
          </figcaption>
        </figure>
      )}

      <h2 className="text-2xl font-semibold sm:text-3xl"><T>What I built</T></h2>
      <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {project.built.map((item) => (
          <li key={item.title} className="border-t-2 border-blue pt-4">
            <h3 className="text-lg font-semibold"><T>{item.title}</T></h3>
            <p className="mt-1"><T>{item.text}</T></p>
          </li>
        ))}
      </ul>

      {project.screenshots && (
        <>
          <h2 className="mt-16 text-2xl font-semibold sm:text-3xl"><T>The platform</T></h2>
          <p className="mt-2 text-soft">{project.screenshotsNote && <T>{project.screenshotsNote}</T>}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <li key={shot.name}>
                <Image src={shot.src} alt={shot.alt} className="w-full border border-panel" />
              </li>
            ))}
          </ul>
        </>
      )}

      <h2 className="mt-16 text-2xl font-semibold"><T>Built with</T></h2>
      <p className="mt-2"><T>{project.stack.join(", ")}</T></p>
      <p className="mt-16">
        <T>{project.atWork ? "More from my experience:" : "Next project:"}</T>{" "}
        <Link className="font-semibold text-blue underline underline-offset-4" href={`/projects/${next.slug}`}>
          <T>{next.name}</T>
        </Link>
      </p>
    </Shell>
  );
}
