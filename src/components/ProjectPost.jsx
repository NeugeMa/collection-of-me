import { useState } from 'react'
import { Globe, Star, Trophy } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import { useLanguage } from '../hooks/useLanguage.jsx'
import { SKILL_ICONS } from '../lib/skillIcons'
import PostSlides from './PostSlides'

const AUTHOR = {
  name: 'Mariana Neugebauer Dourado',
  handle: '@NeugeMa',
  url: 'https://github.com/NeugeMa',
  avatar: 'https://github.com/NeugeMa.png?size=96',
}

const LINK_ICONS = { site: Globe, github: FaGithub }

function PostCard({
  expanded,
  onToggle,
  className,
  hidden,
  title,
  cover,
  slides,
  pdf,
  award,
  intro,
  paragraphs,
  detailsTitle,
  details,
  skills,
  links,
}) {
  const { lang } = useLanguage()

  return (
    <article
      aria-hidden={hidden}
      inert={hidden}
      className={`min-w-0 border border-line bg-panel ${className}`}
    >
      <header className="flex items-center gap-3 p-4 sm:p-5">
        <img
          src={AUTHOR.avatar}
          alt=""
          className="h-11 w-11 shrink-0 rounded-full bg-placeholder object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{AUTHOR.name}</p>
          <a
            href={AUTHOR.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted transition-colors hover:text-rose"
          >
            {AUTHOR.handle}
          </a>
        </div>
      </header>

      <div className="flex flex-col gap-3 px-4 pb-5 text-sm sm:px-5">
        <h3 className="font-sans! text-base font-semibold text-foreground">{title}</h3>

        {award && (
          <p className="flex items-center gap-2 font-semibold text-rose">
            <Trophy size={16} strokeWidth={1.75} className="shrink-0" />
            {award[lang]}
          </p>
        )}

        <p className="text-foreground">{intro[lang]}</p>

        {expanded && (
          <div className="flex flex-col gap-2 text-muted">
            {paragraphs?.[lang].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {detailsTitle && <p>{detailsTitle[lang]}</p>}
            {details && (
              <ul className="flex list-disc flex-col gap-2 pl-4 marker:text-rose">
                {details[lang].map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          className="cursor-pointer self-start text-muted transition-colors hover:text-rose"
        >
          {expanded
            ? lang === 'pt'
              ? 'ver menos'
              : 'see less'
            : lang === 'pt'
              ? '…ver mais'
              : '…see more'}
        </button>
      </div>

      {slides ? (
        <PostSlides title={title} slides={slides} pdf={pdf} />
      ) : (
        <a
          href={links[0].url}
          target="_blank"
          rel="noopener noreferrer"
          className="block border-y border-line"
        >
          <img
            src={cover}
            alt={title}
            loading="lazy"
            className="aspect-video w-full bg-placeholder object-cover"
          />
        </a>
      )}

      <div className="p-4 text-xs text-muted sm:p-5">
        <div className="flex items-start gap-2">
          <Star size={14} strokeWidth={1.5} className="mt-px shrink-0 fill-rose text-rose" />
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {skills.map((skill) => {
              const Icon = SKILL_ICONS[skill]
              return (
                <span key={skill} className="flex items-center gap-1.5">
                  {Icon && <Icon size={12} />}
                  {skill}
                </span>
              )
            })}
          </div>
        </div>
      </div>

      <footer className="flex divide-x divide-line border-t border-line">
        {links.map(({ type, label, url }) => {
          const Icon = LINK_ICONS[type]
          return (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 py-3.5 text-sm text-muted transition-colors hover:bg-soft hover:text-rose"
            >
              <Icon size={16} />
              {label}
            </a>
          )
        })}
      </footer>
    </article>
  )
}

// Lines up header, text, media, skills and links with the post next to it
const ALIGNED = 'md:row-span-5 md:row-start-1 md:grid md:grid-rows-subgrid'
// Also takes the grid's last, flexible row, so only this post gets taller
const FREE = 'md:row-span-6 md:row-start-1 md:self-start'

// Place inside a two-column row with five auto rows plus a flexible one (see About)
function ProjectPost({ column, ...post }) {
  const [expanded, setExpanded] = useState(false)
  const columnClass = column === 0 ? 'md:col-start-1' : 'md:col-start-2'

  return (
    <>
      <PostCard
        {...post}
        expanded={expanded}
        onToggle={() => setExpanded((value) => !value)}
        className={`${columnClass} ${expanded ? FREE : ALIGNED}`}
      />
      {/* Invisible closed copy that keeps the neighbour's size while this post is open */}
      {expanded && (
        <PostCard
          {...post}
          hidden
          expanded={false}
          className={`pointer-events-none invisible hidden ${columnClass} ${ALIGNED}`}
        />
      )}
    </>
  )
}

export default ProjectPost
