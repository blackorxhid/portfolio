import { useEffect, useRef, useState } from "react";
import "./styles.css";

/* ── data ──────────────────────────────────────────────── */
const PROJECTS = [
  {
    num: "01",
    area: "Computer Vision · AI",
    title: "ASL Translator",
    badge: "Award Winning",
    body: "Lead developer on a real-time American Sign Language recognition system. Built with OpenCV for video capture and hand tracking, trained a deep learning model for gesture classification then integrated it into a live app that converts ASL to text in real time.",
    stack: ["Python", "OpenCV", "Deep Learning", "Computer Vision"],
  },
  {
    num: "02",
    area: "Full Stack · Backend",
    title: "Inventory Manager",
    body: "Full-stack Amazon-style inventory app built for a client in Python and SQL. Achieved an 80% reduction in bugs and 50% faster query times through optimized MySQL data retrieval and comprehensive test documentation.",
    stack: ["Python", "Flask", "MySQL", "Tkinter"],
  },
  {
    num: "03",
    area: "Game Dev · 2D",
    title: "2D Platformer",
    body: "Completed 2D platformer in Godot: hero character, moving platforms, collectible coins, and enemy AI. A full game loop designed, built, and shipped.",
    stack: ["Godot", "GDScript"],
  },
  {
    num: "04",
    area: "Game Dev · 3D",
    title: "3D Godot Project",
    badge: "In Progress",
    body: "A 3D game in active development in Godot 4: spatial design, custom shaders, and 3D systems. Assets are being modeled in Blender and integrated directly into the engine.",
    stack: ["Godot 4", "GDScript", "Blender", "GLSL"],
  },
  {
    num: "05",
    area: "3D Design",
    title: "Blender Portfolio",
    badge: "In Progress",
    body: "Modeling, lighting, and rendering 3D scenes in Blender: building a portfolio of assets and environments that feed directly into game projects.",
    stack: ["Blender", "3D Modeling", "Rendering"],
  },
];

/* ── scroll reveal hook ─────────────────────────────────── */
function useReveal(threshold = 0.1) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, on };
}

/* ── components ─────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }) {
  const { ref, on } = useReveal();
  return (
    <div
      ref={ref}
      className={`rv ${on ? "rv--on" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ProjectRow({ p, i }) {
  const { ref, on } = useReveal(0.05);
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      className={`proj-row ${on ? "rv--on" : ""} ${hovered ? "proj-row--hover" : ""}`}
      style={{ transitionDelay: `${i * 60}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="proj-num">{p.num}</span>
      <span className="proj-area">{p.area}</span>
      <div className="proj-main">
        <h3 className="proj-title">{p.title}</h3>
        <p className="proj-body">{p.body}</p>
        <div className="proj-stack">
          {p.stack.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
      <span className="proj-arrow" aria-hidden="true">↗</span>
    </div>
  );
}

/* ── app ─────────────────────────────────────────────────── */
export default function App() {
  const [scrollY, setScrollY] = useState(0);
  const [navSolid, setNavSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      setNavSolid(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site">

      {/* noise overlay */}
      <div className="noise" aria-hidden="true" />

      {/* ambient glow */}
      <div className="glow glow--hero" aria-hidden="true" />
      <div className="glow glow--mid"  aria-hidden="true" />

      {/* ── NAV ── */}
      <nav className={`nav ${navSolid ? "nav--solid" : ""}`}>
        <span className="nav-id">Sara El-Ghazali — Portfolio</span>
        <div className="nav-links">
          {[["projects","Projects"],["about","About"],["contact","Contact"]].map(([id, label]) => (
            <button key={id} className="nav-btn" onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-top">
          <Reveal>
            <p className="hero-status">
              <span className="status-dot" />
              CS Student · Open to internships
            </p>
          </Reveal>
        </div>

        <div className="hero-wordmark">
          <div className="wordmark-line">
            <Reveal delay={0}><span className="wm wm--outline">GAME</span></Reveal>
            <Reveal delay={80}><span className="wm wm--fill">DEV</span></Reveal>
          </div>
          <div className="wordmark-line">
            <Reveal delay={160}><span className="wm wm--fill">3D</span></Reveal>
            <Reveal delay={240}><span className="wm wm--outline">DESIGN</span></Reveal>
          </div>
          <div className="wordmark-line wordmark-line--last">
            <Reveal delay={320}><span className="wm wm--outline">A.I. </span></Reveal>
            <Reveal delay={400}><span className="wm wm--thin">&</span></Reveal>
            <Reveal delay={320}><span className="wm wm--outline">SWE</span></Reveal>
          </div>
        </div>

        <div className="hero-bottom">
          <Reveal delay={480}>
            <p className="hero-desc">
              Building at the edge of game worlds,<br />
              spatial computing, and machine intelligence.
            </p>
          </Reveal>
          <Reveal delay={560}>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>
                View projects <span>↓</span>
              </button>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-line"
              >
                GitHub
              </a>
            </div>
          </Reveal>
        </div>

        <div className="hero-rule" aria-hidden="true" />
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="section">
        <Reveal>
          <header className="sec-header">
            <span className="sec-label">Selected Work</span>
            <h2 className="sec-title">Projects</h2>
          </header>
        </Reveal>

        <div className="proj-list">
          {PROJECTS.map((p, i) => (
            <ProjectRow key={p.num} p={p} i={i} />
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="section section--about">
        <div className="about-grid">
          <Reveal className="about-left">
            <span className="sec-label">About</span>
            <h2 className="sec-title">Sara El-Ghazali</h2>
          </Reveal>
          <div className="about-right">
            <Reveal delay={100}>
              <p className="about-body">
                I'm a Computer Science student at George Mason University who builds things that live at the intersection
                of code and creativity. Game worlds, 3D environments, and AI systems.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="about-body">
                Right now I'm deep in Godot 4, training computer vision models, and sculpting
                environments in Blender. I pick up new tools fast and I'm always working on
                something.
              </p>
            </Reveal>
            <Reveal delay={260}>
              <div className="skills-wrap">
                {[
                  ["Game Dev", "Godot · GDScript · C#"],
                  ["3D", "Blender · Substance · shaders"],
                  ["AI / ML", "PyTorch · scikit-learn · CUDA"],
                  ["Vision", "OpenCV · YOLO · tracking"],
                  ["Python", "NLP · pipelines · automation"],
                ].map(([label, sub]) => (
                  <div key={label} className="skill-item">
                    <span className="skill-name">{label}</span>
                    <span className="skill-tech">{sub}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="section section--contact">
        <Reveal>
          <h2 className="contact-heading">Let's build<br /><em>something.</em></h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="contact-links">
            <a href="mailto:esara0780@gmail.com" className="contact-link">
              <span className="cl-label">Email</span>
              <span className="cl-val">esara0780@gmail.com ↗</span>
            </a>
            <a href="https://github.com/blackorxhid" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="cl-label">GitHub</span>
              <span className="cl-val">github.com/blackorxhid ↗</span>
            </a>
            <a href="https://linkedin.com/in/selghaza" target="_blank" rel="noopener noreferrer" className="contact-link">
              <span className="cl-label">LinkedIn</span>
              <span className="cl-val">linkedin.com/in/selghaza ↗</span>
            </a>
          </div>
        </Reveal>
      </section>

      <footer className="footer">
        <span>© 2026 Sara El-Ghazali</span>
        <span>CS Student — Game Dev · AI · SWE</span>
      </footer>

    </div>
  );
}