import { education } from "../data/education";

const TagGroup = ({ title, items, language }) => (
  <div className="flex flex-col gap-y-3">
    <h4 className="text-xl font-semibold text-yellow-300/90">{title}</h4>
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <span key={item.en} className="bg-zinc-800/80 text-white/90 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium shadow-sm">
          {item[language]}
        </span>
      ))}
    </div>
  </div>
);

export const Education = ({ language }) => {
  const dict = {
    es: { title: "Formación e Idiomas", courses: "Cursos", languages: "Idiomas" },
    en: { title: "Education & Languages", courses: "Courses", languages: "Languages" }
  };
  const t = dict[language];
  const { degree, courses, languages } = education;

  return (
    <div className='w-full mx-auto lg:w-[740px] pb-24'>
      <h3 className='text-white text-4xl font-bold flex pb-8'>
        {t.title}
      </h3>

      <div className="flex flex-col gap-y-8">
        <div>
          <h4 className="text-xl font-semibold text-yellow-300/90 mb-1">{degree.title[language]}</h4>
          <p className="text-base text-gray-300">{degree.institution}</p>
          <p className="text-sm text-gray-400">{degree.period[language]}</p>
        </div>
        <TagGroup title={t.courses} items={courses} language={language} />
        <TagGroup title={t.languages} items={languages} language={language} />
      </div>
    </div>
  );
};
