import React, { useState } from 'react'
import { Header } from './components/Header'
import { Proyect } from './components/Proyects'
import { Presentation } from './components/Presentation'
import { SkillsContent } from './components/SkillsContent'
import { Experience } from './components/Experience'
import { Education } from './components/Education'

export const PortfolioApp = () => {
  const [language, setLanguage] = useState('en');

  return (
    <>
        {/* <Header language={language} /> */}
        <Presentation language={language} setLanguage={setLanguage} />
        <Experience language={language} />
        <Proyect language={language} />
        <SkillsContent language={language} />
        <Education language={language} />
    </>
  )
}
