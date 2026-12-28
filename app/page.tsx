import Link from "next/link";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { education, jobs, profile, skills } from "@/content/profile";
import { findProject, projects, type Project } from "@/content/projects";

const heading = "text-3xl font-semibold";
const section = "pt-24";

export default function Home() {
  return (
    <Shell
      intro={
        <div className="grid items-end gap-6 md:grid-cols-2 md:gap-12">
          <h1 className="text-5xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">
            Software developer
          </h1>
          <p className="max-w-lg text-lg">{profile.intro}</p>
        </div>
      }
    >
      <section id="projects">
        <h2 className={heading}>Projects</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {projects.filter((p) => !p.atWork).map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="group block">
                <Tile project={project} />
                <h3 className="mt-4 text-xl font-semibold underline-offset-4 group-hover:underline">{project.name}</h3>
                <p className="text-soft">{project.context}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className={section}>
        <h2 className={heading}>Experience</h2>
        <ol className="mt-8 space-y-16">
          {jobs.map((job) => {
            const built = findProject(job.slug);
            return (
              <li key={job.company} className="grid items-center gap-x-12 gap-y-6 md:grid-cols-2">
                {built && (
                  <Link href={`/projects/${built.slug}`} aria-label={`${built.name}: see what I built`}>
                    <Tile project={built} />
                  </Link>
                )}
                <div>
                  <p className="text-2xl font-semibold text-teal">{job.years}</p>
                  <h3 className="mt-1 text-2xl leading-tight font-semibold">{job.title}</h3>
                  <p className="mt-1 text-soft">{job.company}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  {built && (
                    <Link
                      href={`/projects/${built.slug}`}
                      className="mt-5 inline-block font-semibold text-teal underline underline-offset-4 hover:no-underline"
                    >
                      See what I built: {built.name}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <h2 className={`${heading} mt-20`}>Education</h2>
        <ul className="mt-8 space-y-8">
          {education.map((item) => (
            <li key={item.title} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
              <p className="font-medium text-teal">{item.years}</p>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-soft">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className={section}>
        <h2 className={heading}>Skills</h2>
        <dl className="mt-6">
          {skills.map((skill) => (
            <div key={skill.area} className="grid gap-1 border-t border-panel py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{skill.area}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact" className={section}>
        <div className="rounded-xl bg-ink px-6 py-12 text-white sm:px-12">
          <h2 className={heading}>Hiring a developer? Write to me.</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Tell me about the role or the project, and I will get back to you by email.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a className="button bg-white text-ink hover:bg-panel hover:text-ink" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a
              className="button border-white hover:bg-white hover:text-ink"
              href={profile.cv}
              target="_blank"
              rel="noopener"
            >
              Open my CV
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

function Tile({ project }: { project: Project }) {
  return (
    <div
      style={{ backgroundColor: project.ground }}
      className="flex aspect-[6/5] items-center justify-center overflow-hidden rounded-xl p-[7%]"
    >
      <Picture project={project} />
    </div>
  );
}
