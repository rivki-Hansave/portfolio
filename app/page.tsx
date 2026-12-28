import Link from "next/link";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { education, jobs, profile, skills } from "@/content/profile";
import { projects } from "@/content/projects";

const heading = "text-3xl font-semibold";
const section = "scroll-mt-10 pt-24";

export default function Home() {
  return (
    <Shell
      panel={
        <>
          <h1 className="text-4xl leading-tight font-semibold sm:text-5xl lg:text-4xl xl:text-5xl">
            Software developer
          </h1>
          <p className="mt-5 max-w-md">{profile.intro}</p>
          <a className="button mt-8 bg-ink text-white hover:bg-[#30356a]" href={profile.cv} target="_blank" rel="noopener">
            Open my CV
          </a>
        </>
      }
    >
      <section id="work" className="scroll-mt-10">
        <h2 className="sr-only">Work</h2>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="group block">
                <div
                  style={{ backgroundColor: project.ground }}
                  className="flex aspect-square items-center justify-center overflow-hidden p-[9%]"
                >
                  <Picture project={project} priority={i === 0} />
                </div>
                <h3 className="mt-4 text-xl font-semibold underline-offset-4 group-hover:underline">{project.name}</h3>
                <p className="text-soft">{project.context}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className={section}>
        <h2 className={heading}>Experience</h2>
        <ol className="mt-8 space-y-12">
          {jobs.map((job) => (
            <li key={job.company} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
              <p className="text-xl font-semibold text-soft">{job.years}</p>
              <div>
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p className="text-soft">{job.company}</p>
                <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <h2 className={`${heading} mt-20`}>Education</h2>
        <ul className="mt-8 space-y-8">
          {education.map((item) => (
            <li key={item.title} className="grid gap-2 sm:grid-cols-[7rem_1fr]">
              <p className="font-medium text-soft">{item.years}</p>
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
        <div className="bg-ink px-6 py-12 text-white sm:px-12">
          <h2 className={heading}>Hiring a developer? Write to me.</h2>
          <p className="mt-3 max-w-xl text-white/80">
            Tell me about the role or the project, and I will get back to you by email.
          </p>
          <a className="button mt-7 bg-white text-ink hover:bg-panel hover:text-ink" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </section>
    </Shell>
  );
}
