import { experience } from "../data/experience";

export const Experience = ({ language }) => {
  const titles = {
    es: "Trayectoria Profesional",
    en: "Professional Trajectory"
  };

  return (
    <div className="w-full lg:w-2/3 mx-auto justify-center items-start pt-24 pb-12 flex flex-col" >
      <h2 className='text-white text-4xl font-bold flex pb-8 w-full max-w-6xl'>
        {titles[language]}
      </h2>
      <div className="w-full max-w-6xl relative border-l border-zinc-700 ml-3">
        {experience.map((item, idx) => (
          <div key={item.id} className="mb-10 ml-6 relative group">
            {/* Timeline Dot */}
            <span className="absolute flex items-center justify-center w-4 h-4 bg-yellow-400 rounded-full -left-[33px] ring-4 ring-zinc-900 group-hover:bg-yellow-300 transition-colors">
            </span>
            
            <h3 className="flex items-center mb-1 text-2xl font-semibold text-yellow-300">
              {item.role[language]} <span className="hidden sm:inline-block bg-zinc-800 text-white/90 text-sm font-medium mr-2 px-3 py-1 rounded-full ml-4 border border-white/10">{item.company}</span>
            </h3>
            <span className="sm:hidden inline-block bg-zinc-800 text-white/90 text-sm font-medium mb-2 px-3 py-1 rounded-full border border-white/10">{item.company}</span>
            <time className="block mb-4 text-sm font-normal leading-none text-gray-400">
              {item.period[language]}
            </time>
            <p className="mb-4 text-base font-normal text-gray-300 text-pretty">
              {item.description[language]}
            </p>
            <ul className="list-disc ml-4 space-y-2 text-sm text-gray-400">
              {item.achievements.map((ach, i) => (
                <li key={i}>{ach[language]}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
