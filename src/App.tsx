import { useEffect, useState } from 'react';
import ParticlePortrait from './components/ParticlePortrait';

type Project = {
  number: string;
  title: string;
  category: string;
  description: string;
  status: string;
  statusClass: string;
  stack: string[];
  visual: 'anime' | 'campus' | 'buddy';
  live?: string;
  source?: string;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'AniStream',
    category: 'FULL-STACK PRODUCT / ANIME DISCOVERY',
    description: 'A full-stack anime discovery and news platform with search, genre browsing, trending lists, airing schedules, watchlists, account profiles and synced preferences. Built around resilient data fetching with caching, fallbacks and rate-limit protection.',
    status: 'IN DEVELOPMENT',
    statusClass: 'status-progress',
    stack: ['Next.js', 'React', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Prisma', 'Better Auth'],
    visual: 'anime',
    live: 'https://anistream-alpha-ten.vercel.app/',
    source: 'https://github.com/bipinkumarnepak031-art/anistream',
  },
  {
    number: '02',
    title: 'CampusRide',
    category: 'WEB APPLICATION / CAMPUS TRANSPORT',
    description: 'A campus bus route and management system with separate student and admin experiences, custom sessions and role-based access. Includes stop tracking, route-exit logic, daily trip updates and dynamic state handling.',
    status: 'BUILT',
    statusClass: 'status-built',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Session Management', 'RBAC'],
    visual: 'campus',
  },
  {
    number: '03',
    title: 'Desktop Buddy',
    category: 'DESKTOP COMPANION / INTERACTIVE EXPERIENCE',
    description: 'A lightweight animated desktop companion that reacts to interaction, includes time and weather utilities, and brings quick mini-games into a playful always-on-screen experience. Core features are built; final polish is underway.',
    status: 'IN DEVELOPMENT',
    statusClass: 'status-progress',
    stack: ['Python', 'Pygame CE', 'Animation Systems', 'Interactive UI'],
    visual: 'buddy',
  },
];

const skillGroups = [
  { label: 'LANGUAGES & UI', key: '01', items: ['JavaScript (ES6+)', 'TypeScript', 'React.js', 'HTML5', 'CSS3', 'Python (Basic)', 'JSON'] },
  { label: 'BACKEND & DATA', key: '02', items: ['Next.js', 'REST APIs', 'GraphQL', 'PostgreSQL', 'Prisma', 'Better Auth', 'MongoDB'] },
  { label: 'ENGINEERING PRACTICE', key: '03', items: ['Git & GitHub', 'API caching', 'Fallback handling', 'Debugging', 'Testing', 'Refactoring', 'Role-based access'] },
  { label: 'AI-ASSISTED WORKFLOW', key: '04', items: ['Prompt engineering', 'AI-assisted development', 'Architecture exploration', 'Test-case drafting', 'Manual verification'] },
];

function ArrowUpRight() {
  return <span className="arrow-up-right" aria-hidden="true">↗</span>;
}

function ProjectVisual({ type }: { type: Project['visual'] }) {
  if (type === 'anime') {
    return (
      <div className="project-visual visual-anime" aria-hidden="true">
        <div className="anime-topline"><span>ANISTREAM / DISCOVERY</span><span>APP PREVIEW · 001</span></div>
        <div className="anime-layout">
          <div className="anime-feature"><span className="mini-label">YOUR NEXT STORY</span><b>Find your<br />next world.</b><i>EXPLORE ANIME ↗</i></div>
          <div className="anime-posters"><span className="poster poster-one">A</span><span className="poster poster-two">N</span><span className="poster poster-three">S</span></div>
        </div>
        <div className="anime-bottom"><span>TRENDING NOW</span><span>TOP RATED</span><span>SEASONAL</span><span>SEARCH ↗</span></div>
      </div>
    );
  }
  if (type === 'campus') {
    return (
      <div className="project-visual visual-campus" aria-hidden="true">
        <div className="campus-map-label"><span>CAMPUSRIDE / ROUTE OVERVIEW</span><span>INTERACTIVE MAP</span></div>
        <div className="route-map">
          <svg viewBox="0 0 520 230" role="presentation">
            <path d="M20 185 C110 185 80 40 195 68 S280 205 360 120 S455 35 500 62" />
            <path className="route-secondary" d="M35 40 C125 55 120 155 245 155 S355 42 485 190" />
            <circle cx="20" cy="185" r="7"/><circle cx="195" cy="68" r="7"/><circle cx="360" cy="120" r="7"/><circle cx="500" cy="62" r="7"/>
            <circle className="route-dot" cx="260" cy="151" r="6"/>
          </svg>
          <span className="map-stop stop-a">GATE 01</span><span className="map-stop stop-b">LIBRARY</span><span className="map-stop stop-c">HOSTEL</span>
          <span className="map-bus">▰</span>
        </div>
        <div className="campus-map-footer"><span>STUDENT PORTAL</span><span>ADMIN CONTROL</span><span>ROUTE 04 / ACTIVE</span></div>
      </div>
    );
  }
  return (
    <div className="project-visual visual-buddy" aria-hidden="true">
      <div className="buddy-orbit orbit-one"/><div className="buddy-orbit orbit-two"/>
      <div className="buddy-face"><span className="buddy-eye eye-left"/><span className="buddy-eye eye-right"/><span className="buddy-mouth"/><span className="buddy-cheek cheek-left"/><span className="buddy-cheek cheek-right"/></div>
      <div className="buddy-chip chip-top">STATE: IDLE / HAPPY</div><div className="buddy-chip chip-bottom">INPUT: TOUCH / SHAKE</div>
      <span className="buddy-spark spark-one">✳</span><span className="buddy-spark spark-two">✦</span>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  useReveal();

  useEffect(() => {
    const links = document.querySelectorAll('.nav-links a, .mobile-contact');
    const closeMenu = () => setMenuOpen(false);
    links.forEach((link) => link.addEventListener('click', closeMenu));
    return () => links.forEach((link) => link.removeEventListener('click', closeMenu));
  }, []);

  return (
    <>
      <div className="ambient-grid" aria-hidden="true" />
      <header className="site-header">
        <a className="brand-mark" href="#top" aria-label="Bipin Kumar Nepak, home"><span className="brand-prompt">~/</span> bipin<span className="brand-cursor">_</span></a>
        <div className="header-center"><span className="header-live-dot"/> AVAILABLE FOR OPPORTUNITIES</div>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#work"><span>01.</span> work</a>
          <a href="#about"><span>02.</span> about</a>
          <a href="#stack"><span>03.</span> stack</a>
          <a href="#education"><span>04.</span> education</a>
        </nav>
        <a className="header-contact" href="mailto:bipinkumarnepak031@gmail.com">contact() <ArrowUpRight /></a>
        <button className={`menu-toggle ${menuOpen ? 'menu-active' : ''}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span/><span/></button>
      </header>

      <main>
        <section className="hero section-shell" id="top">
          <div className="hero-window">
            <div className="window-chrome">
              <div className="window-dots"><i/><i/><i/></div>
              <div className="window-tab"><span className="tab-icon">TS</span> profile.tsx <span className="tab-close">×</span></div>
              <div className="window-path">bipin / portfolio / src / profile.tsx</div>
              <div className="window-language">TypeScript React</div>
            </div>
            <div className="hero-workspace">
              <aside className="file-sidebar">
                <div className="sidebar-heading">EXPLORER</div>
                <div className="tree-root"><span className="tree-arrow">⌄</span> PORTFOLIO</div>
                <div className="tree-file active"><span className="file-icon ts-icon">TS</span> profile.tsx</div>
                <div className="tree-file"><span className="file-icon css-icon">#</span> styles.css</div>
                <div className="tree-file"><span className="file-icon js-icon">JS</span> projects.js</div>
                <div className="tree-file"><span className="file-icon md-icon">M↓</span> README.md</div>
                <div className="sidebar-divider"/>
                <div className="sidebar-heading">OUTLINE</div>
                <div className="outline-item">▸ developer</div>
                <div className="outline-item">▸ selectedWork</div>
                <div className="outline-item">▸ toolkit</div>
                <div className="sidebar-status"><span className="header-live-dot"/> workspace ready</div>
              </aside>
              <div className="hero-editor">
                <div className="editor-breadcrumb">src <span>/</span> profile.tsx <span>/</span> <b>developer</b></div>
                <div className="hero-main-grid">
                  <div className="hero-copy">
                    <p className="hero-kicker"><span className="code-keyword">const</span> <span className="code-variable">developer</span> <span className="code-operator">=</span> <span className="code-brace">&#123;</span></p>
                    <h1>Building software<br/>that solves <span>real problems.</span></h1>
                    <p className="hero-description"><span className="code-comment">// </span>I’m <strong>Bipin Kumar Nepak</strong> — a Computer Science undergraduate and software developer focused on thoughtful full-stack products, clean interfaces and reliable systems.</p>
                    <div className="hero-actions">
                      <a className="button button-primary" href="#work"><span className="button-prompt">$</span> explore_work() <ArrowUpRight /></a>
                      <a className="text-link" href="mailto:bipinkumarnepak031@gmail.com">send_message() <span>↗</span></a>
                    </div>
                    <div className="hero-object-row"><span className="code-brace">&#125;</span><span className="hero-object-label">// BERHAMPUR, ODISHA · INDIA</span></div>
                  </div>
                  <div className="hero-code-card">
                    <div className="code-card-head"><span>developer.config</span><span>● ● ●</span></div>
                    <pre aria-label="Developer profile code"><code><span className="line-no">01</span> <span className="syntax-purple">export const</span> <span className="syntax-blue">profile</span> = &#123;{ '\n' }
<span className="line-no">02</span>   name: <span className="syntax-green">"Bipin Nepak"</span>,{ '\n' }
<span className="line-no">03</span>   role: <span className="syntax-green">"Software Dev"</span>,{ '\n' }
<span className="line-no">04</span>   focus: [{ '\n' }
<span className="line-no">05</span>     <span className="syntax-green">"Full-stack"</span>,{ '\n' }
<span className="line-no">06</span>     <span className="syntax-green">"Product thinking"</span>,{ '\n' }
<span className="line-no">07</span>     <span className="syntax-green">"AI-assisted dev"</span>{ '\n' }
<span className="line-no">08</span>   ],{ '\n' }
<span className="line-no">09</span>   status: <span className="syntax-green">"always_learning"</span>{ '\n' }
<span className="line-no">10</span> &#125;;</code></pre>
                    <div className="code-card-footer"><span><i/> compiled with curiosity</span><span>UTF-8 · LF</span></div>
                  </div>
                </div>
                <div className="hero-terminal">
                  <div className="terminal-label"><span>TERMINAL</span><span>×</span></div>
                  <div className="terminal-line"><span className="terminal-user">bipin@dev</span><span className="terminal-path"> ~/portfolio</span><span className="terminal-dollar"> $</span> <span className="terminal-command">npm run build:ideas</span></div>
                  <div className="terminal-output"><span>✓</span> Interfaces <span>✓</span> APIs <span>✓</span> Curiosity <b>_</b></div>
                </div>
              </div>
            </div>
            <div className="window-statusbar"><span>◉ main*</span><span>Ln 18, Col 24</span><span>Spaces: 2</span><span>TypeScript JSX</span><span className="statusbar-right">Made in Odisha <span>♥</span></span></div>
          </div>
          <div className="hero-scroll-hint"><span className="scroll-wheel"/> SCROLL TO EXPLORE <span className="scroll-hint-line"/></div>
        </section>

        <ParticlePortrait />

        <section className="about-section section-shell" id="about">
          <div className="section-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-index">01 / about.ts</span> <span className="eyebrow-comment">// A LITTLE CONTEXT</span></p>
            <h2>Good software is<br/>felt, not just <span>seen.</span></h2>
          </div>
          <div className="about-content code-file" data-reveal>
            <div className="code-file-bar"><span className="file-icon ts-icon">TS</span> about.ts <span className="file-bar-dots">···</span></div>
            <div className="about-code-content">
              <p className="about-lead"><span className="syntax-purple">const</span> approach = <span className="syntax-green">"turn ideas into fast, reliable web applications"</span>;</p>
              <p>My work sits at the intersection of frontend craft and backend thinking. I care about the details that make products feel smooth: reusable components, resilient APIs, sensible authentication, clear navigation and the small interactions that make a user want to stay.</p>
              <p>I’m driven by curiosity, and I like digging into bugs until I understand the root cause. I use AI as a practical engineering multiplier for exploring architecture, scaffolding, test ideas and refactoring — always paired with manual verification and careful debugging.</p>
              <a className="text-link about-link" href="https://www.linkedin.com/in/bipin-nepak-9b0323381/" target="_blank" rel="noreferrer">open_linkedin() <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section className="principles-section section-shell">
          <div className="principle-intro" data-reveal>
            <div><p className="eyebrow"><span className="eyebrow-index">02 / principles.ts</span> <span className="eyebrow-comment">// THE DETAILS MATTER</span></p><h2>I like the<br/><span>hard parts.</span></h2></div>
            <p className="principle-note">The mindset behind every feature, fix and late-night debugging session.</p>
          </div>
          <div className="principle-grid">
            <article className="principle-card" data-reveal><div className="principle-card-head"><span>01</span><span className="principle-symbol">⌘</span><span>interface.ts</span></div><h3>Thoughtful interfaces</h3><p>Reusable components, responsive layouts and clear navigation that make complex products feel simple.</p><span className="card-return">return <b>clarity;</b></span></article>
            <article className="principle-card" data-reveal><div className="principle-card-head"><span>02</span><span className="principle-symbol">↯</span><span>systems.ts</span></div><h3>Resilient systems</h3><p>API caching, fallback handling, access control and data flows designed to behave well beyond the happy path.</p><span className="card-return">return <b>reliability;</b></span></article>
            <article className="principle-card" data-reveal><div className="principle-card-head"><span>03</span><span className="principle-symbol">✳</span><span>workflow.ts</span></div><h3>AI with intention</h3><p>Structured prompting for faster exploration and implementation, backed by testing, verification and engineering judgement.</p><span className="card-return">return <b>better_work;</b></span></article>
          </div>
        </section>

        <section className="work-section section-shell" id="work">
          <div className="work-heading" data-reveal>
            <div><p className="eyebrow"><span className="eyebrow-index">03 / projects/</span> <span className="eyebrow-comment">// SELECTED WORK</span></p><h2>Things I’ve<br/><span>shipped & shaped.</span></h2></div>
            <p className="work-heading-note">A few products and experiments that reflect how I think, build and solve problems.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card project-${project.visual}`} key={project.number} data-reveal>
                <div className="project-meta"><span><b>{project.number}</b> / {project.category}</span><span className={`project-status ${project.statusClass}`}><i/> {project.status}</span></div>
                <ProjectVisual type={project.visual}/>
                <div className="project-info">
                  <div className="project-title-wrap"><div className="project-file-label"><span className="file-icon ts-icon">{project.visual === 'buddy' ? 'PY' : 'TS'}</span> {project.title.toLowerCase().replaceAll(' ', '-')}.{project.visual === 'buddy' ? 'py' : 'tsx'}</div><h3>{project.title}</h3><p>{project.description}</p></div>
                  <div className="project-details"><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links">{project.live && <a href={project.live} target="_blank" rel="noreferrer">view_live() <ArrowUpRight /></a>}{project.source && <a href={project.source} target="_blank" rel="noreferrer">source_code() <ArrowUpRight /></a>}</div></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="stack-section section-shell" id="stack">
          <div className="stack-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-index">04 / package.json</span> <span className="eyebrow-comment">// THE THINGS I WORK WITH</span></p>
            <h2>My current<br/><span>toolkit.</span></h2>
            <p className="stack-summary">Tools are only as good as the problems they help solve. These are the technologies and practices I reach for most often.</p>
          </div>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div className="skill-group" key={group.label} data-reveal>
                <div className="skill-group-label"><span>{group.key}</span> {group.label.toLowerCase().replaceAll(' ', '_')}</div>
                <div className="skill-chips">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="education-section section-shell" id="education">
          <div className="education-heading" data-reveal>
            <p className="eyebrow"><span className="eyebrow-index">05 / education.log</span> <span className="eyebrow-comment">// THE FOUNDATION</span></p>
            <h2>Learning is<br/><span>part of the build.</span></h2>
          </div>
          <div className="education-timeline">
            <article className="education-item" data-reveal><div className="education-year">2027 <span>EXPECTED</span></div><div className="education-detail"><h3>B.Tech — Computer Science & Engineering</h3><p>Biju Patnaik University of Technology (BPUT), Rourkela</p><span className="education-score">CURRENT AGGREGATE · 70.35%</span></div><span className="education-marker"/></article>
            <article className="education-item" data-reveal><div className="education-year">2021 — 2024</div><div className="education-detail"><h3>Diploma — Computer Science & Engineering</h3><p>State Council for Technical Education & Vocational Training (SCTE&VT), Bhubaneswar</p><span className="education-score">FINAL SCORE · 63.04%</span></div><span className="education-marker"/></article>
            <article className="education-item" data-reveal><div className="education-year">2021</div><div className="education-detail"><h3>Matriculation — BSE Odisha</h3><p>Board of Secondary Education, Odisha</p><span className="education-score">FINAL SCORE · 82.83%</span></div><span className="education-marker"/></article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div className="contact-topline" data-reveal><span>// END OF FILE</span><span>HAVE A GOOD PROBLEM? LET’S SOLVE IT.</span></div>
          <div className="contact-content" data-reveal>
            <p className="eyebrow"><span className="eyebrow-index">06 / contact.ts</span> <span className="eyebrow-comment">// THE NEXT CHAPTER</span></p>
            <h2>Have an idea?<br/><span>Let’s build it.</span></h2>
            <a className="contact-email" href="mailto:bipinkumarnepak031@gmail.com"><span className="email-prompt">$</span> bipinkumarnepak031@gmail.com <ArrowUpRight /></a>
            <p className="contact-note">Open to conversations, collaborations and opportunities to build thoughtful software.</p>
          </div>
          <div className="contact-orbit" aria-hidden="true"><span>{'{ BN }'}</span></div>
          <footer className="site-footer">
            <a className="brand-mark" href="#top"><span className="brand-prompt">~/</span> bipin<span className="brand-cursor">_</span></a>
            <span>© 2026 · BUILT WITH REACT & CURIOSITY</span>
            <div className="footer-links">
  <a
    href="https://github.com/bipinkumarnepak031-art"
    target="_blank"
    rel="noreferrer"
  >
    github <ArrowUpRight />
  </a>

  <a
    href="https://www.linkedin.com/in/bipin-nepak-9b0323381/"
    target="_blank"
    rel="noreferrer"
  >
    linkedin <ArrowUpRight />
  </a>

  <a
    href="https://www.instagram.com/bipin_kumar_nepak/?hl=en"
    target="_blank"
    rel="noreferrer"
  >
    instagram <ArrowUpRight />
  </a>

  <a href="mailto:bipinkumarnepak031@gmail.com">
    email <ArrowUpRight />
  </a>
</div>
          </footer>
        </section>
      </main>
    </>
  );
}

export default App;
