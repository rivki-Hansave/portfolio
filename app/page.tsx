import Link from "next/link";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { education, jobs, profile, skills } from "@/content/profile";
import { findProject, projects } from "@/content/projects";

const heading = "text-3xl font-semibold sm:text-[2.75rem] sm:leading-tight";
const band = "wrap pt-16 sm:pt-24";

export default function Home() {
  return (
    <Shell
      bands
      intro={
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <h1 className="text-4xl leading-[1.15] font-semibold text-balance sm:text-5xl">{profile.headline}</h1>
          <div className="space-y-4 text-white/85 lg:pt-1.5">
            {profile.about.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      }
    >
      <section id="projects">
        <div className={band}>
          <h2 className={heading}>Projects</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.filter((p) => !p.atWork).map((project) => (
              <li key={project.slug} className="flex">
                <Link href={`/projects/${project.slug}`} className="group block w-full rounded-2xl bg-white p-6 shadow-[0_10px_40px_-18px_rgb(47_52_160/0.35)] transition-shadow hover:shadow-[0_16px_50px_-16px_rgb(47_52_160/0.5)] sm:p-8">
                  <h3 className="text-xl font-semibold underline-offset-4 group-hover:text-blue group-hover:underline">{project.name}</h3>
                  <p className="mt-1 text-soft">{project.context}</p>
                  <p className="mt-4">{project.summary}</p>
                  <p className="mt-4 text-soft">{project.stack.join(", ")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="experience">
        <div className={band}>
          <h2 className={heading}>Experience</h2>
          <ol className="mt-10 border-l-2 border-blue/25">
            {jobs.map((job) => {
              const built = findProject(job.slug);
              return (
                <li key={job.company} className="relative pb-16 pl-6 last:pb-0 sm:pl-12">
                  <span aria-hidden="true" className="absolute top-2 -left-[9px] size-4 rounded-full bg-blue" />
                  <p className="text-2xl font-semibold text-blue">{job.years}</p>
                  <div className="mt-4 grid items-start gap-x-14 gap-y-8 md:grid-cols-2">
                    <div>
                      <h3 className="text-xl leading-tight font-semibold">{job.title}</h3>
                      <p className="mt-1 text-soft">{job.company}</p>
                      <ul className="mt-4 list-disc space-y-1.5 pl-5">
                        {job.points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                      {built && (
                        <Link
                          href={`/projects/${built.slug}`}
                          className="mt-5 inline-block font-semibold text-blue underline underline-offset-4 hover:no-underline"
                        >
                          See what I built: {built.name}
                        </Link>
                      )}
                    </div>
                    {built && <Picture project={built} />}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="skills">
        <div className={`${band} grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div>
          <h2 className={heading}>Education</h2>
          <ul className="mt-8 space-y-8">
            {education.map((item) => (
              <li key={item.title} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
                <p className="font-semibold text-blue">{item.years}</p>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="text-soft">{item.place}</p>
                </div>
              </li>
            ))}
          </ul>
          </div>
          <div>
          <h2 className={heading}>Skills</h2>
          <dl className="mt-6">
            {skills.map((skill) => (
              <div key={skill.area} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-blue">{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
          </div>
        </div>
      </section>

      <section id="contact" className="mt-20 bg-ink text-white sm:mt-28">
        <div className="wrap pt-16 pb-10 sm:pt-20">
          <h2 className={heading}>Hiring a developer? Write to me.</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Tell me about the role or the project, and I will get back to you by email.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a className="button bg-white text-ink hover:bg-panel" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a
              className="button hover:bg-white hover:text-ink"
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
