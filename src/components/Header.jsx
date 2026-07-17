import React from 'react'

export const Header = ({ language = 'es' }) => {
  const dict = {
    es: {
      home: "Inicio",
      about: "Sobre mí",
      projects: "Proyectos",
      contact: "Contacto"
    },
    en: {
      home: "Home",
      about: "About",
      projects: "Projects",
      contact: "Contact"
    }
  };
  const t = dict[language];

  return (
    <header className="flex justify-center items-center py-5 ">
        <span></span>
        <nav className='flex flex-row gap-x-10 opacity-80 '>
            <a href="/">{t.home}</a>
            <a href="/about">{t.about}</a>
            <a href="/projects">{t.projects}</a>
            <a href="/contact">{t.contact}</a>
        </nav>
    </header>
  )
}
