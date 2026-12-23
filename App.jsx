import { useEffect, useState } from 'react'
import { EMAIL, languages, ratedSkills, certifications, projects } from './data.js'
import photo from './sameer-portrait.jpg'

const NAV = ['Home', 'About', 'Skills', 'Projects', 'Contact']
const WORDS = ['web apps', 'mobile apps', 'database systems']
const PHOTO = photo

function Typed() {
  const [s, set] = useState({ word: 0, len: WORDS[0].length, del: false })
  useEffect(() => {
    const full = WORDS[s.word].length
    const wait = !s.del && s.len === full ? 1600 : s.del ? 45 : 90
    const t = setTimeout(() => {
      if (!s.del && s.len === full) set({ ...s, del: true })
      else if (s.del && s.len === 0) set({ word: (s.word + 1) % WORDS.length, len: 0, del: false })
      else set({ ...s, len: s.len + (s.del ? -1 : 1) })
    }, wait)
    return () => clearTimeout(t)
  }, [s])
  return <span className="accent">{WORDS[s.word].slice(0, s.len)}</span>
}

const Section = ({ id, tag, title, sub, alt, children }) => (
  <section id={id} className={alt ? 'alt' : ''}>
    <div className="wrap">
      <header className="heading"><span className="tag">{tag}</span><h2>{title}</h2>{sub && <p className="muted">{sub}</p>}</header>
      {children}
    </div>
  </section>
)

export default function App() {
  const [menu, setMenu] = useState(false)
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => {
    setCopied(true); setTimeout(() => setCopied(false), 1500)
  })
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `${f.get('message')}\n\n${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <nav>
        <div className="wrap bar">
          <a href="#home" className="logo">MS<span className="accent">.</span></a>
          <div className={menu ? 'links open' : 'links'}>
            {NAV.map((n) => <a key={n} href={'#' + n.toLowerCase()} onClick={() => setMenu(false)}>{n}</a>)}
          </div>
          <div className="actions">
            <button className="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☾' : '☀'}</button>
            <a href="#contact" className="btn small">Hire Me</a>
            <button className="icon burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
          </div>
        </div>
      </nav>

      <main>
        <section id="home">
          <div className="wrap hero">
            <div>
              <span className="pill">● Available for internships &amp; jobs</span>
              <p className="mono muted">&lt;hello world /&gt; I'm</p>
              <h1>M. Sameer</h1>
              <p className="role">I build <Typed /></p>
              <p className="muted intro">Software Engineer focused on building modern, scalable and user-friendly digital products. I enjoy working across the stack with React, Flutter and today's web tools.</p>
              <div className="row">
                <a className="btn" href="#projects">View Projects →</a>
                <a className="btn ghost" href="#contact">Get In Touch</a>
              </div>
              <div className="row connect"><span className="muted">Connect with me</span><a className="chip mono" href={'mailto:' + EMAIL}>{EMAIL}</a></div>
            </div>
            <div className="frame">
              <img src={PHOTO} alt="Portrait of M. Sameer" width="800" height="1000" />
              <span className="float top mono">&lt;/&gt; Software Engineer</span>
              <span className="float bottom mono"><span className="blue">const</span> dev = "Sameer";</span>
            </div>
          </div>
        </section>

        <Section id="about" tag="ABOUT ME" title="Who I Am" alt>
          <div className="about">
            <div className="aboutPhoto">
              <img src={PHOTO} alt="M. Sameer" width="800" height="1000" loading="lazy" />
              <span className="float">&lt;/&gt; Software Engineer</span>
            </div>
            <div>
              <h3>I'm M. Sameer, a passionate Software Engineer.</h3>
              <p className="muted">I like taking messy problems and turning them into clean, working software. From full websites to mobile apps and database systems, I enjoy building things people actually use.</p>
              <p className="muted">I'm studying at Ziauddin University and I'm open to internships and full-time roles where I can contribute in web development, mobile apps and software engineering while I keep learning.</p>
              <dl className="card dark">
                {[['Name', 'M. Sameer'], ['University', 'Ziauddin University'], ['Location', 'Karachi, Pakistan'], ['Email', EMAIL]].map(([k, v]) => (
                  <div key={k}><dt className="mono">{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
              <div className="stats">
                {[['10+', 'Projects built'], ['5+', 'Certifications'], ['3', 'Languages spoken']].map(([n, l]) => (
                  <div key={l}><strong>{n}</strong><span className="muted">{l}</span></div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid four">
            {[['{ }', 'Clean Code', 'Readable, maintainable and scalable code.'], ['</>', 'Full Stack', 'Comfortable from the UI down to the database.'], ['>_', 'Fast Learner', 'Picks up new tools and frameworks quickly.'], ['Aa', 'Multilingual', 'Speaks English and Urdu fluently.']].map(([i, t, d]) => (
              <div className="card dark hover" key={t}><span className="mono accent">{i}</span><h4>{t}</h4><p className="muted">{d}</p></div>
            ))}
          </div>
        </Section>

        <Section id="skills" tag="SKILLS" title="My Toolkit" sub="The languages and tools I use most.">
          <div className="grid three">
            <div className="card">
              <h4><span className="num">01</span> Programming Languages</h4>
              <ul className="langs">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
            {ratedSkills.map((g, i) => (
              <div className="card" key={g.title}>
                <h4><span className="num">0{i + 2}</span> {g.title}</h4>
                {g.items.map(([name, v]) => (
                  <div className="skill" key={name}>
                    <div><span>{name}</span><span className="mono muted">{v}%</span></div>
                    <div className="track"><div style={{ width: v + '%' }} /></div>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="certs">
            <strong>Certifications</strong>
            <ul className="chips">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </Section>

        <Section id="projects" tag="PROJECTS" title="What I've Built" sub="A selection of web, mobile and systems projects." alt>
          <div className="filters">
            {['All', 'Web', 'Mobile', 'System'].map((f) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="grid three">
            {projects.filter((p) => filter === 'All' || p.type === filter).map((p) => (
              <article className="card hover project" key={p.title}>
                <div className="file mono"><span>{p.file}</span><span className="badge">{p.type.toUpperCase()}</span></div>
                <h4>{p.title}</h4>
                <p className="muted">{p.text}</p>
                <ul className="chips mono">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                {p.live && (
                  <div className="row">
                    <a className="btn small" href={p.live} target="_blank" rel="noreferrer">Live Demo ↗</a>
                    <a className="btn small ghost" href={p.code} target="_blank" rel="noreferrer">GitHub ↗</a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" tag="CONTACT" title="Let's Talk" sub="Have a project in mind or want to hire me? Send a message and I'll get back to you as soon as I can.">
          <div className="contact">
            <div className="stack">
              <div className="card"><span className="muted">Email</span><p className="break">{EMAIL}</p><button className="btn small ghost" onClick={copy}>{copied ? 'Copied ✓' : 'Copy'}</button></div>
              <div className="card"><span className="muted">Location</span><p>Karachi, Pakistan</p></div>
              <pre className="card mono">{`// Let's build something great
const team = ["you", "Sameer"];
const result = await collaborate(team);
return "🚀 Something great";`}</pre>
            </div>
            <form className="card stack" onSubmit={send}>
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Subject<input name="subject" required /></label>
              <label>Message<textarea name="message" rows="5" required /></label>
              <button className="btn">Send Message</button>
              <p className="muted note">This opens your email app with the message filled in.</p>
            </form>
          </div>
        </Section>
      </main>

      <footer><div className="wrap"><span className="logo">MS<span className="accent">.</span></span> © 2026 M. Sameer. Built with care.</div></footer>
    </>
  )
}
