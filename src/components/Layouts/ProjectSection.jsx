import { projects } from "../../site";

const ProjectSection = () => (
  <>
    <h1 className="pt-6 pb-12 text-4xl font-semibold text-primary md:text-5xl">Projects</h1>
    <div className="flex flex-col gap-16 lg:gap-20">
      {projects.map((project) => (
        <article key={project.title} className="grid items-center gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <div className={`grid gap-3 ${project.images.length > 1 ? "md:grid-cols-2" : ""}`}>
            {project.images.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.w}
                height={image.h}
                className="h-auto w-full rounded border border-slate-700"
              />
            ))}
          </div>
          <div>
            <h2 className="text-3xl font-semibold">{project.title}</h2>
            <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>
            <p className="mt-4 text-primary">{project.stack.join(", ")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  Open site
                </a>
              )}
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                View code on GitHub
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
);

export default ProjectSection;
