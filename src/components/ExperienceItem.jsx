import { Star } from 'lucide-react'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { SKILL_ICONS } from '../lib/skillIcons'

const COPY = {
  en: {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    internship: 'Internship',
    present: 'Present',
    badge: 'Present',
  },
  pt: {
    months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    internship: 'Estágio',
    present: 'o momento',
    badge: 'Atual',
  },
}

function ExperienceItem({ logo, company, role, start, end, skills }) {
  const { lang } = useLanguage()
  const copy = COPY[lang]

  const formatMonth = (value) => {
    const [year, month] = value.split('-').map(Number)
    return `${copy.months[month - 1]} ${year}`
  }
  const period = `${formatMonth(start)} – ${end ? formatMonth(end) : copy.present}`

  return (
    <li className="flex gap-4 py-7 sm:gap-6">
      <img src={logo} alt="" className="h-12 w-12 shrink-0 object-cover sm:h-14 sm:w-14" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-sans! text-lg font-semibold text-foreground">{role}</h3>
          {!end && (
            <span className="mt-1 shrink-0 bg-rose px-2 py-0.5 text-xs font-semibold text-background">
              {copy.badge}
            </span>
          )}
        </div>

        <p className="mt-0.5 text-foreground">
          {company} · {copy.internship}
        </p>
        <p className="mt-1 text-sm text-muted">{period}</p>

        <div className="mt-4 flex items-start gap-2 text-sm">
          <Star size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 fill-rose text-rose" />

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {skills.map((skill) => {
              const Icon = SKILL_ICONS[skill]
              return (
                <span key={skill} className="flex items-center gap-1.5 text-foreground">
                  {Icon && <Icon size={13} className="text-muted" />}
                  {skill}
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </li>
  )
}

export default ExperienceItem
