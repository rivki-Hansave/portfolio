import Link from "next/link";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { education, jobs, profile, skills } from "@/content/profile";
import { findProject, projects } from "@/content/projects";

const heading = "text-4xl sm:text-6xl";
const section = "pt-28 sm:pt-40";

export default function Home() {
  return (
    <Shell
      intro={
        <>
          <h1 className="text-[clamp(3.25rem,11vw,9.5rem)] leading-[0.95]">Software developer</h1>
          <p className="mt-10 max-w-xl text-xl text-white/85 sm:mt-14 sm:text-2xl">{profile.intro}</p>
        </>
      }
      outro={
        <section id="contact" className="on-green bg-green text-white">
          <div className="wrap py-24 sm:py-32">
            <h2 className={heading}>Hiring a developer? Write to me.</h2>
            <p className="mt-6 max-w-xl text-xl text-white/85">
              Tell me about the role or the project, and I will get back to you by email.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a className="button bg-gold text-green hover:bg-white" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="button" href={profile.cv} target="_blank" rel="noopener">
                Open my CV
              </a>
            </div>
          </div>
        </section>
      }
    >
      <section id="projects">
        <h2 className={heading}>Projects</h2>
        <ul className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2">
          {projects.filter((p) => !p.atWork).map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="group block">
                <Picture project={project} />
                <h3 className="mt-6 text-3xl group-hover:text-brass">{project.name}</h3>
                <p className="mt-1 text-soft">{project.context}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className={section}>
        <h2 className={heading}>Experience</h2>
        <ol className="mt-12 space-y-20 sm:space-y-28">
          {jobs.map((job) => {
            const built = findProject(job.slug);
            return (
              <li key={job.company} className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-[7fr_6fr]">
                {built && <Picture project={built} />}
                <div>
                  <p className="text-xl text-brass">{job.years}</p>
                  <h3 className="mt-2 text-3xl leading-tight sm:text-4xl">{job.title}</h3>
                  <p className="mt-1 text-soft">{job.company}</p>
                  <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-brass">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  {built && (
                    <Link
                      href={`/projects/${built.slug}`}
                      className="textlink mt-8 inline-block"
                    >
                      See what I built: {built.name}
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <h2 className={`${heading} mt-28 sm:mt-40`}>Education</h2>
        <ul className="mt-12">
          {education.map((item) => (
            <li key={item.title} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[14rem_1fr]">
              <p className="text-brass">{item.years}</p>
              <div>
                <h3 className="text-2xl">{item.title}</h3>
                <p className="text-soft">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className={section}>
        <h2 className={heading}>Skills</h2>
        <dl className="mt-12">
          {skills.map((skill) => (
            <div key={skill.area} className="grid gap-1 border-t border-line py-6 sm:grid-cols-[14rem_1fr]">
              <dt className="font-display text-2xl leading-tight">{skill.area}</dt>
              <dd>{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Shell>
  );
}
