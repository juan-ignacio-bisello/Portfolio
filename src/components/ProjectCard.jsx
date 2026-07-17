import { IconExternalLink, IconBrandGithub, IconCheck } from '@tabler/icons-react';

export const ProjectCard = ({ project, language }) => {
  const dict = {
    es: {
      keyFeatures: "Características Clave:",
      live: "Ver proyecto",
      source: "Código fuente"
    },
    en: {
      keyFeatures: "Key Features:",
      live: "Live Project",
      source: "Source Code"
    }
  };
  const t = dict[language];

  return (
    <div className='flex flex-col bg-zinc-900 rounded-2xl p-8 shadow-lg max-w-6xl w-full mx-auto mb-10'>
      <div className='flex flex-col md:flex-row items-start gap-8'>
        
        {/* Texts */}
        <div className='flex-1'>
          <h2 className='text-3xl font-bold text-yellow-300 mb-2'>{project.title[language]}</h2>
          <h3 className='text-xl font-semibold text-white/90 mb-4'>{project.role[language]}</h3>
          <p className='text-base leading-relaxed text-gray-300 mb-6'>
            {project.description[language]}
          </p>

          {/* Key Features */}
          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <div className='mb-6'>
              <h4 className='text-lg font-semibold text-yellow-200 mb-3'>{t.keyFeatures}</h4>
              <ul className='space-y-3'>
                {project.keyFeatures.map((feature, idx) => (
                  <li key={idx} className='flex items-start gap-x-2 text-sm text-gray-400'>
                    <IconCheck className='text-yellow-400 shrink-0 mt-0.5' size={20} />
                    <span>{feature[language]}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className='mb-6'>
            <div className='flex flex-wrap gap-2'>
              {project.stack.map((tech, idx) => (
                <span key={idx} className='bg-white/10 text-white/80 text-xs font-semibold px-3 py-1 rounded-full border border-white/10'>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className='flex gap-x-4'>
            {project.liveLink && (
              <a 
                href={project.liveLink} 
                target='_blank' 
                rel='noopener noreferrer' 
                className='flex items-center gap-x-2 bg-yellow-400 text-zinc-900 font-bold px-4 py-2 rounded-lg hover:bg-yellow-300 transition-colors'
              >
                <IconExternalLink size={20} />
                {t.live}
              </a>
            )}
            {project.githubLink && (
              <a 
                href={project.githubLink} 
                target='_blank' 
                rel='noopener noreferrer' 
                className='flex items-center gap-x-2 bg-zinc-800 text-white font-bold px-4 py-2 rounded-lg border border-white/10 hover:bg-zinc-700 transition-colors'
              >
                <IconBrandGithub size={20} />
                {t.source}
              </a>
            )}
          </div>
        </div>

        {/* Images (Optional) */}
        {(project.images?.desktop || project.images?.mobile) && (
          <div className='flex-shrink-0 flex flex-col items-center justify-center gap-4 w-full md:w-[280px]'>
            {project.images?.desktop && (
              <img
                className='rounded-lg object-cover w-full shadow-lg border border-white/10'
                src={project.images.desktop}
                alt={`Screenshot de ${project.title[language]}`}
              />
            )}
            {project.images?.desktopSecondary && (
              <img
                className='rounded-lg object-cover w-full shadow-lg border border-white/10'
                src={project.images.desktopSecondary}
                alt={`Screenshot secundario de ${project.title[language]}`}
              />
            )}
            {project.images?.mobile && (
              <img
                className='rounded-lg object-contain h-[500px] w-full shadow-lg mt-4'
                src={project.images.mobile}
                alt={`Mobile responsive ${project.title[language]}`}
              />
            )}
          </div>
        )}

      </div> 
    </div>
  );
};
