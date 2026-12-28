import Link from "next/link";
import { HebrewTitle } from "@/components/HebrewTitle";
import { Picture } from "@/components/Picture";
import { Shell } from "@/components/Shell";
import { T } from "@/components/T";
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
          <h1 className="text-4xl leading-[1.15] font-semibold text-balance sm:text-5xl"><T>{profile.headline}</T></h1>
          <div className="space-y-4 text-white/85 lg:pt-1.5">
            {profile.about.map((text) => <p key={text}><T>{text}</T></p>)}
          </div>
        </div>
      }
    >
      <HebrewTitle title="רבקה הנסב, מפתחת תוכנה" />
      <section id="experience">
        <div className={band}>
          <h2 className={heading}><T>Experience</T></h2>
          <ol className="mt-10 space-y-16">
            {jobs.map((job) => {
              const built = findProject(job.slug);
              return (
                <li key={job.company} className="grid items-center gap-x-14 gap-y-8 md:grid-cols-2">
                  <div>
                    <p className="font-semibold text-blue"><T>{job.years}</T></p>
                    <h3 className="mt-1 text-xl leading-tight font-semibold"><T>{job.title}</T></h3>
                    <p className="mt-1 text-soft"><T>{job.company}</T></p>
                    <ul className="mt-4 list-disc space-y-1.5 ps-5">
                      {job.points.map((point) => <li key={point}><T>{point}</T></li>)}
                    </ul>
                    {built && (
                      <Link
                        href={`/projects/${built.slug}`}
                        className="mt-5 inline-block font-semibold text-blue underline underline-offset-4 hover:no-underline"
                      >
                        <T>{`See what I built: ${built.name}`}</T>
                      </Link>
                    )}
                  </div>
                  {built && <Picture project={built} />}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="projects">
        <div className={band}>
          <h2 className={heading}><T>Projects</T></h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.filter((p) => !p.atWork).map((project) => (
              <li key={project.slug} className="flex">
                <Link href={`/projects/${project.slug}`} className="group block w-full rounded-2xl bg-white p-6 shadow-[0_10px_40px_-18px_rgb(47_52_160/0.35)] transition-shadow hover:shadow-[0_16px_50px_-16px_rgb(47_52_160/0.5)] sm:p-8">
                  <h3 className="text-xl font-semibold underline-offset-4 group-hover:text-blue group-hover:underline"><T>{project.name}</T></h3>
                  <p className="mt-1 text-soft"><T>{project.context}</T></p>
                  <p className="mt-4"><T>{project.summary}</T></p>
                  <p className="mt-4 text-soft"><T>{project.stack.join(", ")}</T></p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="education">
        <div className={band}>
          <h2 className={heading}><T>Education</T></h2>
          <ul className="mt-8 space-y-8">
            {education.map((item) => (
              <li key={item.title} className="grid gap-2 sm:grid-cols-[8rem_1fr]">
                <p className="font-semibold text-blue"><T>{item.years}</T></p>
                <div>
                  <h3 className="text-lg font-semibold"><T>{item.title}</T></h3>
                  <p className="text-soft"><T>{item.place}</T></p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="skills">
        <div className={band}>
          <h2 className={heading}><T>Skills</T></h2>
          <dl className="mt-6">
            {skills.map((skill) => (
              <div key={skill.area} className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-blue"><T>{skill.area}</T></dt>
                <dd><T>{skill.items}</T></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="mt-20 bg-ink text-white sm:mt-28">
        <div className="wrap pt-16 pb-10 sm:pt-20">
          <h2 className={heading}><T>Hiring a developer? Write to me.</T></h2>
          <p className="mt-3 max-w-xl text-white/80">
            <T>Tell me about the role or the project, and I will get back to you by email.</T>
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <a className="button bg-white text-ink hover:bg-panel" href={`mailto:${profile.email}`}>
              <T>{profile.email}</T>
            </a>
            <a
              className="button hover:bg-white hover:text-ink"
              href={profile.cv}
              target="_blank"
              rel="noopener"
            >
              <T>Open my CV</T>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
