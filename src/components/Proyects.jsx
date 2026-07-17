import { ProjectCard } from "./ProjectCard";
import { projects } from "../data/projects";

export function Proyect({ language }) {
  const titles = {
    es: "Experiencia y Proyectos Destacados",
    en: "Experience & Featured Projects"
  };

  return (
    <div className="w-full lg:w-2/3 mx-auto justify-center items-center pt-24 flex flex-col" >
      <h2 className='text-white text-4xl font-bold flex pb-8 w-full max-w-6xl' >{titles[language]}</h2>
      <div className="w-full flex flex-col gap-y-12">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} language={language} />
        ))}
      </div>
    </div>
  );
}
