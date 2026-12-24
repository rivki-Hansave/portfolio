import Link from "next/link";
import { Slabs } from "@/components/Slabs";
import { education, jobs, profile, skills } from "@/content/profile";
import { projects, siteLayers } from "@/content/projects";

export default function Home() {
  return (
    <>
      <section className="bg-turquoise">
        <div className="wrap grid items-center gap-8 py-12 md:grid-cols-[1.1fr_1fr] md:py-16">
          <div>
            <h1 className="text-[2.6rem] leading-[1.05] font-bold text-balance sm:text-5xl lg:text-6xl">
              I build web systems from the database to the screen.
            </h1>
            <p className="mt-6 max-w-lg text-lg">
              I&apos;m {profile.name}, a software developer. I work mainly with C#, ASP.NET Core and SQL Server, with
              React and Angular on the front end.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a className="button border-ink bg-ink text-white hover:bg-cobalt" href="#projects">See my projects</a>
              <a className="button hover:bg-white" href={profile.cv} target="_blank" rel="noopener">Open my CV</a>
            </div>
          </div>
          <Slabs layers={siteLayers} className="mx-auto w-full max-w-md" />
        </div>
      </section>

      <section id="projects" className="wrap py-16 sm:py-24">
        <h2 className="text-4xl font-bold">Projects</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <Link
                href={`/projects/${project.slug}`}
                style={{ backgroundColor: project.ground }}
                className={`group grid h-full gap-6 rounded-xl p-6 sm:p-10 ${i === 0 ? "items-center md:grid-cols-2" : "content-between"}`}
              >
                <div>
                  <p>{project.context}</p>
                  <h3 className="mt-1 text-3xl leading-tight font-bold">{project.name}</h3>
                  <p className="mt-4 max-w-md">{project.summary}</p>
                  <p className="mt-5 font-bold underline decoration-2 underline-offset-4 group-hover:no-underline">
                    See what I built
                  </p>
                </div>
                <Slabs layers={project.layers} className="mx-auto w-full max-w-72" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="experience" className="bg-[#eef0ff] py-16 sm:py-24">
        <div className="wrap">
          <h2 className="text-4xl font-bold">Experience</h2>
          <ol className="mt-10 grid gap-12 md:grid-cols-2">
            {jobs.map((job) => (
              <li key={job.company}>
                <p className="text-5xl font-bold text-cobalt">{job.years}</p>
                <h3 className="mt-3 text-2xl leading-tight font-bold">{job.title}</h3>
                <p className="text-lg">{job.company}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
          <h2 className="mt-20 text-3xl font-bold">Education</h2>
          <ul className="mt-6 grid gap-8 md:grid-cols-2">
            {education.map((item) => (
              <li key={item.title}>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p>{item.place}</p>
                <p>{item.years}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <h2 className="text-4xl font-bold">Skills</h2>
        <dl className="mt-8">
          {skills.map((skill) => (
            <div key={skill.area} className="grid gap-1 border-t-2 border-ink py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="text-xl font-bold">{skill.area}</dt>
              <dd className="text-lg">{skill.items}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
