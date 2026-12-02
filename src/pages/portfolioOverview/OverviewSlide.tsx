import type { ReactNode } from 'react'
import SkillLogo from '../SkillLogo'
import { portfolioSections, selectedProjects } from '../../data/overviewStories'

export function OverviewSlide({ number, label, title, children, className = '' }: { number: number; label: string; title?: ReactNode; children: ReactNode; className?: string }) {
  const section = portfolioSections[number - 1]
  const project = selectedProjects.find(({ title: name }) => name.toUpperCase() === section.group)
  const [, fileName] = section.title.split(' · ')

  return (
    <section className={['overview-slide', number > 1 && 'overview-file-page', className].filter(Boolean).join(' ')} id={`portfolio-page-${number}`} aria-label={`${number}. ${section.title}`} data-page={number}>
      <header className="overview-spread-heading">
        <div>
          {project ? (
            <p className="overview-file-path">
              <span className="overview-folder-tab">{project.title}</span>
              <span className="overview-current-file">{fileName}</span>
            </p>
          ) : (
            <p className="overview-eyebrow">{label}</p>
          )}
          {title && <h2>{title}</h2>}
        </div>
        <span className="overview-wordmark">seoyoung<span>.log</span></span>
      </header>
      <div className="overview-spread-body">{children}</div>
      <div className="overview-spread-footer">
        <span>JEONG SEOYOUNG <i> / </i> {section.group}</span>
        <span>{String(number).padStart(2, '0')} <i>/ {String(portfolioSections.length).padStart(2, '0')}</i></span>
      </div>
    </section>
  )
}

export function Screen({ project, name, label, phone = false }: { project: string; name: string; label: string; phone?: boolean }) {
  return <figure className={`overview-device${phone ? ' overview-phone' : ''}`}><img src={`/images/projects/${project}/screens/${name}.png`} alt={label} loading="eager" /></figure>
}

type ProjectScreenshot = { name: string; caption: string }

export function ProjectScreens({ project, primary, secondary, phone = false }: {
  project: string
  primary: ProjectScreenshot
  secondary: ProjectScreenshot
  phone?: boolean
}) {
  return (
    <div className={`overview-showcase overview-showcase--${phone ? 'phone' : 'tablet'}`}>
      {[primary, secondary].map(({ name, caption }) => (
        <div key={name} className="overview-showcase-screen">
          <Screen project={project} name={name} label={caption} phone={phone} />
          <p className="overview-caption">{caption}</p>
        </div>
      ))}
    </div>
  )
}




export function Tags({ values }: { values: string[] }) {
  return (
    <ul className="overview-tags" aria-label="사용 기술">
      {values.map(value => (
        <li key={value}><SkillLogo name={value} /><span>{value}</span></li>
      ))}
    </ul>
  )
}

export function ProjectContributions({ className, items }: { className: string; items: readonly string[] }) {
  return (
    <section className={className}>
      <h3>담당한 일</h3>
      <ul className="overview-contribution-list">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>
  )
}

export function Award() {
  return <span className="overview-award">
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 2.5h7v4a3.5 3.5 0 0 1-7 0v-4ZM4.5 4h-2v1a2.5 2.5 0 0 0 2 2.5m7-3.5h2v1a2.5 2.5 0 0 1-2 2.5M8 10v3m-2.5.5h5" />
    </svg>
    수상
  </span>
}

export function ReaderIcon({ name }: { name: 'left' | 'right' | 'download' | 'chevron' }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'left' && <path d="m14 6-6 6 6 6" />}
    {name === 'right' && <path d="m10 6 6 6-6 6" />}
    {name === 'chevron' && <path d="m7 10 5 5 5-5" />}
    {name === 'download' && <><path d="M12 3v12m-4-4 4 4 4-4" /><path d="M5 15v5h14v-5" /></>}
  </svg>
}
