
const skillCategories = [
  {
    title: "Frontend",
    skills: ["React / React 19", "Next.js", "TypeScript", "Redux Toolkit", "TanStack React Query", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "Backend & Bases de Datos",
    skills: ["Node.js", "Express", "FastAPI (Python)", "TypeScript", "PostgreSQL", "MongoDB", "SQL Server", "MySQL", "Pydantic"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS (RDS, Lambda, API Gateway, VPC, Amplify)", "Docker", "GitHub Actions", "Cloudflare DNS/Security"]
  },
  {
    title: "Mobile & Testing",
    skills: ["React Native (Expo)", "Jest", "Vitest", "Supertest"]
  }
];

export const SkillsContent = ({ language }) => {
  const dict = {
    es: {
      title: "Habilidades Técnicas",
      footer: "Enfoque proactivo, diseño arquitectónico sólido, trabajo en equipo y capacidad analítica orientada a resultados de negocio."
    },
    en: {
      title: "Technical Skills",
      footer: "Proactive approach, solid architectural design, teamwork, and analytical capacity oriented towards business results."
    }
  };
  const t = dict[language];

  return (
    <div className='w-full mx-auto lg:w-[740px] py-24'>

      <h3 className='text-white text-4xl font-bold flex pb-8' >
        {t.title}
      </h3>

      <div className="flex flex-col gap-y-8">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="flex flex-col gap-y-3">
            <h4 className="text-xl font-semibold text-yellow-300/90">{category.title}</h4>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, sIdx) => (
                <span key={sIdx} className="bg-zinc-800/80 text-white/90 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium hover:bg-zinc-700/80 transition-colors shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <br />
      
      <p className="text-xl opacity-80 text-wrap mt-8">
        {t.footer}
      </p>

    </div>
  )
}
