import ExperienceItem from '../components/ExperienceItem'
import { useLanguage } from '../hooks/useLanguage.jsx'

// Dates are 'YYYY-MM'; leave `end` out for the current job
const experiences = [
  {
    logo: '/logos/itau.png',
    company: 'Itaú Unibanco',
    role: { en: 'Analysis Engineer Intern', pt: 'Estagiária de Engenharia de Análise' },
    start: '2026-12',
    skills: ['Data Analysis', 'SQL', 'Python', 'AWS'],
  },
  {
    logo: '/logos/integration-consulting.png',
    company: 'Integration Consulting',
    role: {
      en: 'System Developer Full Stack Intern',
      pt: 'Estagiária de Desenvolvimento de Sistemas Full Stack',
    },
    start: '2026-01',
    end: '2026-11',
    skills: ['React.js', 'C#', 'TypeScript', 'JavaScript', 'Azure', 'SQL', 'DevOps', 'Git'],
  },
  {
    logo: '/logos/fiap.png',
    company: 'FIAP',
    role: { en: 'Technical Support Intern', pt: 'Estagiária de Suporte Técnico' },
    start: '2024-09',
    end: '2026-01',
    skills: ['Microsoft Excel', 'CMD', 'Cloud', 'Hardware'],
  },
]

function Experiences() {
  const { lang } = useLanguage()

  return (
    <section
      id="experiences"
      className="border-b border-line px-6 py-16 sm:px-12 lg:px-24 lg:py-20"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-10 flex items-center gap-6 sm:gap-10">
          <span className="w-12 text-sm text-muted sm:w-24">03</span>
          <h2 className="flex-1 font-display text-3xl sm:text-4xl">
            {lang === 'pt' ? 'Experiências' : 'Experiences'}
          </h2>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {experiences.map((experience) => (
            <ExperienceItem
              key={experience.company}
              {...experience}
              role={experience.role[lang]}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Experiences
