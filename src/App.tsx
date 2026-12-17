import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { ArrowRight, Award, Download, ExternalLink, Mail, Menu, X } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import { certificates, projects, skills } from './data'
import DeepNovaPage from './DeepNovaPage'
import ProjectDetailsPage from './ProjectDetailsPage'

const fade = (reduceMotion: boolean | null) => ({
  initial: reduceMotion ? false : { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: reduceMotion ? 0 : 0.55 },
})

function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const deepNova = location.pathname.startsWith('/projects/')
  const links = deepNova
    ? [{ label: 'Portfolio', href: '/#projects' }]
    : [
        ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Certifications', '#certifications'],
        ['Education', '#education'], ['Journey', '#journey'], ['Resume', '#resume'], ['Contact', '#contact'],
      ].map(([label, href]) => ({ label, href }))

  return (
    <nav className="nav" aria-label="Primary navigation">
      <div className="container nav-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)}><span className="brand-mark">AJ</span><span>Allen Jusvin J</span></Link>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
        <div className={open ? 'nav-links open' : 'nav-links'}>
          {links.map(link => link.href.startsWith('/') ? <Link key={link.label} to={link.href} onClick={() => setOpen(false)}>{link.label}</Link> : <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        </div>
      </div>
    </nav>
  )
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function Portfolio() {
  const reduceMotion = useReducedMotion()
  const [mailSent, setMailSent] = useState(false)
  const { register, handleSubmit, formState: { errors }, reset } = useForm<{name:string;email:string;message:string}>()

  const onSubmit = (data: {name:string;email:string;message:string}) => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.name}`)
    const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name}\nEmail: ${data.email}`)
    window.location.href = `mailto:jusvinallen32@gmail.com?subject=${subject}&body=${body}`
    setMailSent(true)
    reset()
  }

  return (
    <main>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <motion.div {...fade(reduceMotion)}>
            <span className="eyebrow">Software Developer · AI &amp; ML Enthusiast</span>
            <h1>Building Intelligent Solutions. <span>Turning Ideas Into Reality.</span></h1>
            <p className="hero-copy">I am a Computer Science and Engineering student passionate about software development, artificial intelligence, and emerging technologies. I enjoy transforming ideas into practical applications through programming, problem-solving, and innovative technology.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore My Projects <ArrowRight size={16}/></a>
              <a className="button" href="/resume.pdf" download><Download size={16}/>Download Resume</a>
              <a className="button" href="#contact">Contact Me</a>
            </div>
            <div className="social-row">
              <a className="social-link" href="https://github.com/Allen-Jusvin" target="_blank" rel="noreferrer">GitHub</a>
              <a className="social-link" href="https://www.linkedin.com/in/allen-jusvin-099688326" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </motion.div>
          <motion.aside className="card toolkit-panel" {...fade(reduceMotion)} aria-label="Organized overview of technologies">
            <div className="toolkit-heading"><span className="eyebrow">Current Toolkit</span><h2>Technologies I work with</h2><p>A quick, organized overview of my development tools.</p></div>
            <div className="toolkit-groups">
              {skills.filter(group => ['Programming', 'Frontend', 'Backend', 'Tools'].includes(group.name)).map(group => (
                <div className="toolkit-group" key={group.name}>
                  <h3>{group.name}</h3>
                  <div className="skill-items">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="About" title="Curious by nature. Practical by approach." /></motion.div>
          <div className="about-grid">
            <motion.div className="about-copy" {...fade(reduceMotion)}>
              <p>I am a Computer Science and Engineering student at St. Joseph&apos;s Institute of Technology, passionate about software development, artificial intelligence, and emerging technologies.</p>
              <p>I enjoy transforming ideas into practical applications by combining programming, problem-solving, and modern development tools.</p>
              <p>My interests include backend engineering, computer vision, AI-powered systems, blockchain technologies, and software architecture.</p>
              <p>Through hands-on projects, I continuously explore new technologies, experiment with innovative approaches, and strengthen my ability to develop reliable and meaningful software solutions.</p>
              <p>I believe in learning by building, understanding problems deeply, and continuously improving as a developer.</p>
            </motion.div>
            <motion.aside className="card info-card" {...fade(reduceMotion)}>
              <div className="info-row"><div className="info-label">Education</div><div className="info-value">B.E. Computer Science and Engineering</div></div>
              <div className="info-row"><div className="info-label">Institution</div><div className="info-value">St. Joseph&apos;s Institute of Technology, Chennai</div></div>
              <div className="info-row"><div className="info-label">Graduation</div><div className="info-value">2028</div></div>
              <div className="info-row"><div className="info-label">Professional interests</div><div className="info-value">AI systems, backend engineering, computer vision</div></div>
            </motion.aside>
          </div>
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Technical Skills" title="Tools for building, testing, and deploying." /></motion.div>
          <div className="skills-grid">
            {skills.map((group, index) => <motion.article className="card skill-card" key={group.name} {...fade(reduceMotion)} transition={{duration:reduceMotion?0:.45,delay:index*.025}}><h3>{group.name}</h3><div className="skill-items">{group.items.map(skill => <span key={skill}>{skill}</span>)}</div></motion.article>)}
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Featured Projects" title="Selected engineering work." text="A mix of AI, backend, desktop, blockchain, and visualization projects." /></motion.div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article className={index === 0 ? 'card project-card featured' : 'card project-card'} key={project.name} {...fade(reduceMotion)}>
                <div className="project-art"><div className="project-art-grid"/><div className="project-symbol"><Award size={index === 0 ? 54 : 38}/></div></div>
                <div className="project-body">
                  <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
                  <h3>{project.name}</h3><p>{project.description}</p>
                  <div className="tech-row">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                  <Link className="text-link" to={`/projects/${project.slug}`}>{project.slug === 'deepnova' ? 'View technical case study' : 'Read project details'} <ArrowRight size={15}/></Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="certifications">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Certifications" title="Coursework and technical learning." /></motion.div>
          <div className="timeline">
            {certificates.map(cert => <motion.article className="card timeline-card" key={cert.title} {...fade(reduceMotion)}><div className="year">{cert.date}</div><h3>{cert.title}</h3><p>NPTEL · Consolidated score: {cert.score}</p><a className="text-link" style={{marginTop:16}} href={cert.file} target="_blank" rel="noreferrer">View certificate <ExternalLink size={14}/></a></motion.article>)}
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Education" title="Computer Science & Engineering" /></motion.div>
          <motion.article className="card resume-band" {...fade(reduceMotion)}><div><h3>Bachelor of Engineering — Computer Science and Engineering</h3><p>St. Joseph&apos;s Institute of Technology, OMR, Chennai – 600119</p></div><span className="chip">Expected 2028</span></motion.article>
        </div>
      </section>

      <section className="section" id="journey">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Technical Journey" title="Learning. Building. Improving." text="My technical journey is driven by curiosity and practical implementation. I enjoy exploring new technologies, understanding how systems work, and applying what I learn through hands-on projects." /></motion.div>
          <div className="timeline">
            {[
              ['Software Development','Building practical applications and strengthening core engineering fundamentals.'],
              ['AI & Computer Vision','Experimenting with detection models and domain-specific feature fusion.'],
              ['Backend & Systems','Creating APIs, processing pipelines, and reliable data workflows.'],
            ].map(([title,text]) => <motion.article className="card timeline-card" key={title} {...fade(reduceMotion)}><h3>{title}</h3><p>{text}</p></motion.article>)}
          </div>
        </div>
      </section>

      <section className="section" id="resume">
        <div className="container">
          <motion.div className="card resume-band" {...fade(reduceMotion)}><div><span className="eyebrow">Resume</span><h3>Interested in the complete technical profile?</h3><p>Download a PDF copy for the full education and project summary.</p></div><a className="button primary" href="/resume.pdf" download><Download size={16}/>Download My Resume</a></motion.div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container">
          <motion.div {...fade(reduceMotion)}><SectionHeading eyebrow="Contact" title="Let&apos;s Build Something Great Together." text="I am always interested in connecting with developers, technology enthusiasts, recruiters, and people working on innovative ideas." /></motion.div>
          <div className="contact-grid">
            <motion.aside className="card contact-list" {...fade(reduceMotion)}>
              <a className="contact-link" href="mailto:jusvinallen32@gmail.com"><Mail size={19}/><div><span>Email</span><strong>jusvinallen32@gmail.com</strong></div></a>
              <a className="contact-link" href="https://github.com/Allen-Jusvin" target="_blank" rel="noreferrer"><ExternalLink size={19}/><div><span>GitHub</span><strong>Allen-Jusvin</strong></div></a>
              <a className="contact-link" href="https://www.linkedin.com/in/allen-jusvin-099688326" target="_blank" rel="noreferrer"><ExternalLink size={19}/><div><span>LinkedIn</span><strong>Allen Jusvin</strong></div></a>
            </motion.aside>
            <motion.form className="card contact-form" onSubmit={handleSubmit(onSubmit)} {...fade(reduceMotion)}>
              <div className="form-grid">
                <div className="field"><label htmlFor="name">Name</label><input id="name" {...register('name',{required:'Please enter your name'})}/>{errors.name && <span className="error">{errors.name.message}</span>}</div>
                <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" {...register('email',{required:'Please enter your email',pattern:{value:/^\S+@\S+\.\S+$/,message:'Enter a valid email'}})}/>{errors.email && <span className="error">{errors.email.message}</span>}</div>
              </div>
              <div className="field"><label htmlFor="message">Message</label><textarea id="message" {...register('message',{required:'Please enter a message',minLength:{value:10,message:'Message must be at least 10 characters'}})}/>{errors.message && <span className="error">{errors.message.message}</span>}</div>
              <button className="button primary" type="submit">Open Email Draft <ArrowRight size={16}/></button>
              <p className="form-note">{mailSent ? 'Your email application should now open with the draft prepared.' : 'This form prepares an email in your default email application; it does not claim to send a server-side message.'}</p>
            </motion.form>
          </div>
        </div>
      </section>
    </main>
  )
}

function Footer() {
  return <footer className="footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} Allen Jusvin J</span><span>Software Developer · AI &amp; ML Enthusiast</span></div></footer>
}

export default function App() {
  return <BrowserRouter><div className="app-shell"><Navbar/><Routes><Route path="/" element={<Portfolio/>}/><Route path="/projects/deepnova" element={<DeepNovaPage/>}/><Route path="/projects/:slug" element={<ProjectDetailsPage/>}/></Routes><Footer/></div><Analytics /></BrowserRouter>
}
