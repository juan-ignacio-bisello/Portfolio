import { Badge } from './Badge';
import Github from './Icons/Github';
import LinkedIn from './Icons/LinkedIn';
import { Email } from './Icons/Email';

export const Presentation = ({ language, setLanguage }) => {
  const languages = [
    { code: 'es', label: 'Español' },
    { code: 'en', label: 'English' }
  ];

  const dict = {
    es: {
      greeting: "¡Hola! Soy Ignacio",
      subtitle: "Full Stack Engineer & Cloud Solutions Developer ",
      specialization: "especializado en diseñar sistemas comerciales distribuidos de alta concurrencia, automatización de infraestructura en la nube y optimización de procesos de negocio.",
      location: "Basado en Buenos Aires, Argentina."
    },
    en: {
      greeting: "Hi! I'm Ignacio",
      subtitle: "Full Stack Engineer & Cloud Solutions Developer ",
      specialization: "specialized in designing high-concurrency distributed systems, cloud infrastructure automation, and business process optimization.",
      location: "Based in Buenos Aires, Argentina."
    }
  };

  const t = dict[language];

  return (
    <>
      <div className='w-full mx-auto lg:w-[740px] pt-12 lg:pt-24 flex flex-col'>
        
        {/* Language Selector */}
        <div className='flex items-center justify-start mb-12'>
          <div className='flex space-x-1 bg-zinc-800 p-1 rounded-xl'>
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  language === lang.code 
                    ? 'bg-zinc-700 text-yellow-300 shadow-sm' 
                    : 'text-gray-400 hover:text-white hover:bg-zinc-700/50'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <img className='rounded-full w-16 h-16 mb-4 shadow-md' 
          src="https://res.cloudinary.com/dfuwdpual/image/upload/v1752678477/foto_objuub.jpg" 
          alt="biselloJuan photo" />
        <h1 className='text-white text-5xl font-bold flex flex-row gap-x-4 pb-7 items-center'>
          {t.greeting} 
          <a 
            href='https://www.linkedin.com/in/juan-ignacio-bisello-aa94281a7/'
            target='_blank'
            rel='noopener'
            className='flex justify-center items-center hover:scale-105 transition-transform' 
          >
            <Badge />
          </a>
        </h1>
        <h2 className='text-2xl opacity-80 text-wrap leading-relaxed'>
          {t.subtitle} <span className='text-yellow-200/90'>{t.specialization}</span> {t.location}
        </h2>

        <nav className='flex gap-x-4 mt-8'>
          <Github className='size-12 rounded-full border border-white/10 flex *:justify-center items-center gap-x-2 p-2 hover:scale-110 hover:bg-white/5 transition ' />
          <LinkedIn className='size-12 rounded-full border border-white/10 flex *:justify-center items-center gap-x-2 p-2 hover:scale-110 hover:bg-white/5 transition ' />
          <Email className='size-12 rounded-full border border-white/10 flex *:justify-center items-center gap-x-2 p-2 hover:scale-110 hover:bg-white/5 transition ' />
        </nav>
        
      </div>
    </>
  )
}
