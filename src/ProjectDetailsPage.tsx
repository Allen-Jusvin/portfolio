import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Boxes, CircleDot, Code2, Compass, Layers3 } from 'lucide-react'
import { projects } from './data'

const fade = (reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: reduce ? 0 : 0.5 },
})

export default function ProjectDetailsPage() {
  const { slug } = useParams()
  const reduce = useReducedMotion()
  const project = projects.find(item => item.slug === slug)

  useEffect(() => {
    if (project) document.title = `${project.name} | Allen Jusvin J`
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [project])

  if (!project) {
    return (
      <main className="deep-section">
        <div className="container">
          <span className="eyebrow">Project not found</span>
          <h1 className="detail-title">This project page is unavailable.</h1>
          <Link className="back-link" to="/#projects"><ArrowLeft size={16}/> Back to projects</Link>
        </div>
      </main>
    )
  }

  const sections = [
    { title: 'The challenge', text: project.detail.challenge, icon: <Compass size={21}/> },
    { title: 'Project approach', text: project.detail.approach, icon: <Layers3 size={21}/> },
    { title: 'Development status', text: project.detail.statusNote, icon: <CircleDot size={21}/> },
  ]

  return (
    <main>
      <section className="detail-hero">
        <div className="container">
          <Link className="back-link detail-back" to="/#projects"><ArrowLeft size={16}/> Back to all projects</Link>
          <motion.div {...fade(reduce)}>
            <div className="project-meta detail-meta"><span>{project.category}</span><span>{project.status}</span></div>
            <span className="eyebrow">Project Overview</span>
            <h1 className="detail-title">{project.name}</h1>
            <p className="detail-lead">{project.detail.overview}</p>
            <div className="detail-tech">
              {project.technologies.map(technology => <span className="chip" key={technology}>{technology}</span>)}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="deep-section">
        <div className="container">
          <motion.div {...fade(reduce)}>
            <span className="eyebrow">Project Context</span>
            <h2>Why this project, and how it is approached.</h2>
          </motion.div>
          <div className="card-grid detail-context-grid">
            {sections.map(section => (
              <motion.article className="card tech-card detail-context-card" key={section.title} {...fade(reduce)}>
                {section.icon}<h3>{section.title}</h3><p>{section.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="deep-section">
        <div className="container">
          <motion.div {...fade(reduce)}>
            <span className="eyebrow">Project Scope</span>
            <h2>{project.detail.scopeTitle}</h2>
            <p className="detail-intro">The items below summarize the documented goals and capabilities for this project. They are not a claim that every item is already implemented.</p>
          </motion.div>
          <div className="detail-scope-grid">
            {project.detail.scope.map((item, index) => (
              <motion.article className="card detail-scope-card" key={item} {...fade(reduce)}>
                <span className="detail-index">0{index + 1}</span><p>{item}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="deep-section">
        <div className="container">
          <motion.div {...fade(reduce)}>
            <span className="eyebrow">Technology</span>
            <h2>Tools selected for the project.</h2>
          </motion.div>
          <motion.div className="card detail-stack-card" {...fade(reduce)}>
            <div className="detail-stack-icon"><Code2 size={22}/></div>
            <div><h3>Technology stack</h3><p>Technologies documented for this project.</p></div>
            <div className="detail-tech detail-stack-items">{project.technologies.map(technology => <span className="chip" key={technology}>{technology}</span>)}</div>
          </motion.div>
        </div>
      </section>

      <section className="deep-section detail-end">
        <div className="container">
          <motion.div className="card detail-next" {...fade(reduce)}>
            <div><span className="eyebrow">More work</span><h2>Explore another project.</h2><p>Browse the portfolio for more project summaries and technical details.</p></div>
            <Link className="button primary" to="/#projects">Back to projects <ArrowRight size={16}/></Link>
          </motion.div>
          <Link className="back-link" to="/#projects"><Boxes size={16}/> Return to the portfolio</Link>
        </div>
      </section>
    </main>
  )
}
