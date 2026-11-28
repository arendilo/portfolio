import { useEffect, useRef, useState } from "react";
import { certificates, experiences, site, skills } from "./data/site";
import { projects } from "./data/projects";
import type { Certificate, DetailItem, Project, ProjectLink } from "./data/types";

type Page = "home" | "projects" | "certificates" | "contact";

const palettes = ["sunday", "form", "good", "olive", "bloom"];
const pad = (n: number) => String(n).padStart(2, "0");
const projectIndex = (p: Project) => projects.findIndex((x) => x.id === p.id);
const categories = Array.from(new Set(projects.map((p) => p.category)));
const featuredProjects = (() => {
  const picked = projects.filter((p) => p.featured);
  return picked.length ? picked : projects.slice(0, 3);
})();
const skillGroups = Array.from(new Set(skills.map((s) => s.category))).map((category) => ({
  category,
  items: skills.filter((s) => s.category === category),
}));

function Arrow({ diagonal = false, left = false }: { diagonal?: boolean; left?: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      style={{ transform: left ? "rotate(180deg)" : diagonal ? "rotate(-45deg)" : undefined }}
    >
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}
function Flower({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx="50" cy="27" rx="12" ry="25" transform={`rotate(${i * 45} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="12" fill="var(--paper)" />
    </svg>
  );
}
function ProjectArt({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="project-art has-image">
        <img
          src={project.image}
          alt={`${project.name} preview`}
          loading="lazy"
          style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
        />
      </div>
    );
  }
  return (
    <div className={`project-art ${palettes[projectIndex(project) % palettes.length]}`} aria-hidden="true">
      <span className="art-small">{project.category.toUpperCase()}</span>
      <div className="fallback-word">{project.name}</div>
      <span className="art-bottom">{project.badge ? project.badge.toUpperCase() : site.name.toUpperCase()}</span>
    </div>
  );
}
function LinkButton({ link }: { link: ProjectLink }) {
  if (link.disabled || !link.href) {
    return (
      <span className="button link-chip disabled" title="Haven't released yet">
        {link.label}
      </span>
    );
  }
  return (
    <a className="button link-chip" href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label} <Arrow diagonal />
    </a>
  );
}
function Detail({ item }: { item: DetailItem }) {
  return (
    <li>
      {item.label && <strong>{item.label} </strong>}
      {item.text}
      {item.sub && (
        <ul>
          {item.sub.map((s) => (
            <li key={s.text}>
              {s.label && <strong>{s.label} </strong>}
              {s.text}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
function Modal({
  children,
  close,
  label,
}: {
  children: React.ReactNode;
  close: () => void;
  label: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      dialog.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="overlay"
      aria-label={label}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <button className="modal-close" onClick={close} aria-label="Close overlay">
        ×
      </button>
      {children}
    </dialog>
  );
}
function App() {
  const getPage = (): Page => {
    const value = window.location.hash.replace("#/", "");
    return ["projects", "certificates", "contact"].includes(value) ? (value as Page) : "home";
  };
  const [page, setPage] = useState<Page>(getPage);
  const [project, setProject] = useState<Project | null>(null);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [filter, setFilter] = useState("All projects");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const onHash = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    document.title = `${page === "home" ? "Design, code & songs" : page[0].toUpperCase() + page.slice(1)} — ${site.name}`;
  }, [page]);
  const { hero, about, contact } = site;
  return (
    <div className="site">
      <header className="header">
        <a href="#/" className="logo" aria-label={`${site.name} home`}>
          {site.logo}
          <span>.</span>
        </a>
        <nav aria-label="Main navigation">
          {(["home", "projects", "certificates", "contact"] as Page[]).map((p) => (
            <a
              key={p}
              className={page === p ? "active" : ""}
              aria-current={page === p ? "page" : undefined}
              href={p === "home" ? "#/" : `#/${p}`}
            >
              <span className="nav-symbol" aria-hidden="true">
                {p === "home" ? "✦" : p === "projects" ? "▦" : p === "certificates" ? "◇" : "↗"}
              </span>
              {p[0].toUpperCase() + p.slice(1)}
            </a>
          ))}
        </nav>
        <a className="button cv-button" href={site.cv} download>
          Download CV{" "}
          <svg
            width="15"
            height="15"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4" />
          </svg>
        </a>
      </header>
      <main>
        {page === "home" && (
          <>
            <section className="notebook-hero">
              <div className="hero-corner eyebrow">{hero.corner}</div>
              <span className="hero-volume eyebrow">{hero.volume}</span>
              <div className="name-composition">
                <span className="handwritten name-note">{hero.greeting}</span>
                <span className="mini-label label-mint">{hero.labelMint}</span>
                <span className="mini-label label-yellow">{hero.labelYellow}</span>
                <h1 className={site.name.length > 6 ? "long-name" : undefined}>
                  {site.name.toUpperCase()}
                  <span className="name-period">.</span>
                </h1>
                <span className="role-label">{hero.role}</span>
                <span className="location-label">{hero.location}</span>
              </div>
              <div className="hero-availability">
                <span className="status-dot" /> {hero.availability}
              </div>
              <h2>
                {hero.headline[0]}
                <br />
                <span className="personality">
                  {hero.headline[1]}
                  <Flower />
                </span>
              </h2>
              <p>{hero.lede}</p>
              <a className="button primary" href="#/projects">
                <span className="button-icon">
                  <Arrow diagonal />
                </span>{" "}
                VIEW MY WORK
              </a>
              <span className="hero-doodle doodle-left" aria-hidden="true">
                ✳
              </span>
              <span className="hero-doodle doodle-right" aria-hidden="true">
                ✦
              </span>
              <a
                className="hero-scroll eyebrow"
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                A LITTLE MORE ABOUT ME ↓
              </a>
            </section>
            <section className="about section-wrap" id="about">
              <div className="about-art">
                <div className="about-frame">
                  <img src={about.portrait} alt={about.portraitAlt} />
                  <span>THE PERSON BEHIND THE PIXELS</span>
                </div>
                <span className="handwritten photo-sidenote">that's me.</span>
              </div>
              <div className="about-copy">
                <span className="eyebrow">01 / ABOUT ME</span>
                <h2 className="boxed-title">{about.title}</h2>
                {about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <div className="skill-stickers">
                  {about.stickers.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="studio-polaroid">
                <div className="tape" />
                <img src={about.pixel} alt={about.pixelAlt} className="pixel-photo" />
                <span className="handwritten">pixel me.</span>
              </div>
            </section>
            <section className="experience-section">
              <div className="section-wrap">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">02 / THE JOURNEY SO FAR</span>
                    <h2>
                      Experience
                      <br />
                      <em>journey.</em>
                    </h2>
                  </div>
                  <span className="handwritten journey-note">a little better, every year. ↗</span>
                </div>
                <div className="experience-timeline">
                  {experiences.map((exp, i) => (
                    <div className="experience-card" key={exp.role + exp.time}>
                      <div className="experience-number">
                        {pad(i + 1)}
                        <Flower />
                      </div>
                      <div>
                        <span className="eyebrow">{exp.time}</span>
                        <h3>{exp.role}</h3>
                        <span className="company">{exp.company}</span>
                      </div>
                      <div className="experience-description">
                        <p>{exp.text}</p>
                        <div className="tags">
                          {exp.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
            <section className="work-section">
              <div className="work-title">
                <span className="eyebrow">03 / SELECTED WORK</span>
                <h2>
                  A few favorites<span className="heading-spark">✳</span>
                </h2>
                <p>Projects that show how I think, across code, interface, and sound.</p>
              </div>
              <div className="featured-projects">
                {featuredProjects.map((item, i) => (
                  <button
                    className={`featured-project feature-${i % 3}`}
                    key={item.id}
                    onClick={() => setProject(item)}
                    aria-label={`Open ${item.name} project`}
                  >
                    <span className="folder-tab">✦ PROJECT {pad(i + 1)}</span>
                    <div className="featured-copy">
                      <span className="eyebrow">{item.category.toUpperCase()}</span>
                      <h3>{item.name}</h3>
                      <p>{item.homeBlurb ?? item.description}</p>
                      <span className="view-project">
                        VIEW PROJECT <Arrow diagonal />
                      </span>
                    </div>
                    <div className="featured-art">
                      <span className="art-tape" />
                      <ProjectArt project={item} />
                    </div>
                  </button>
                ))}
              </div>
              <div className="carousel-footer">
                <span className="handwritten">there's more where that came from.</span>
                <a className="button" href="#/projects">
                  View all projects <Arrow diagonal />
                </a>
              </div>
            </section>
            <section className="tools-section section-wrap">
              <div>
                <span className="eyebrow">04 / SKILLS & TOOLS</span>
                <h2>
                  What I
                  <br />
                  <em>work with.</em>
                </h2>
                <p>
                  Design, code, and music,
                  <br />
                  all in one toolkit.
                </p>
              </div>
              <div className="tool-list">
                {skillGroups.map((group) => (
                  <div className="tool-group" key={group.category}>
                    <span className="eyebrow tool-group-title">{group.category.toUpperCase()}</span>
                    {group.items.map((s) => {
                      const n = skills.indexOf(s);
                      return (
                        <div className={`tool tool-${n % 6}`} key={s.title}>
                          <span className="tool-icon">{s.icon}</span>
                          <div>
                            <h3>{s.title}</h3>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </section>
            <ContactBanner />
          </>
        )}
        {page === "projects" && (
          <section className="inner-page section-wrap">
            <div className="page-intro">
              <span className="eyebrow">PROJECT ARCHIVE</span>
              <h1>
                Project
                <br />
                <em>archive.</em>
              </h1>
              <p>
                An evolving archive of UI/UX drafts, web projects, graphic designs, and musical
                explorations.
              </p>
              <Flower />
            </div>
            <div className="filters" aria-label="Filter projects">
              {["All projects", ...categories].map((f) => (
                <button
                  className={filter === f ? "selected" : ""}
                  key={f}
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                >
                  {f}
                  <span>
                    {pad(
                      f === "All projects"
                        ? projects.length
                        : projects.filter((p) => p.category === f).length,
                    )}
                  </span>
                </button>
              ))}
            </div>
            <div className="project-grid">
              {projects
                .filter((p) => filter === "All projects" || p.category === filter)
                .map((p) => (
                  <button className="project-tile" key={p.id} onClick={() => setProject(p)}>
                    <ProjectArt project={p} />
                    <div className="project-caption">
                      <div>
                        <h2>{p.name}</h2>
                        <span>
                          {p.category}
                          {p.badge ? ` · ${p.badge}` : ""}
                        </span>
                      </div>
                      <span className="circle-button">
                        <Arrow diagonal />
                      </span>
                    </div>
                  </button>
                ))}
            </div>
          </section>
        )}
        {page === "certificates" && (
          <section className="inner-page section-wrap">
            <div className="page-intro">
              <span className="eyebrow">ACADEMIC & PROFESSIONAL CREDENTIALS</span>
              <h1>
                My
                <br />
                <em>certifications.</em>
              </h1>
              <p>
                Verified certificates and credentials earned in web development, computer science,
                and internet technologies.
              </p>
              <Flower />
            </div>
            <div className="certificate-grid">
              {certificates.map((c, i) => (
                <button key={c.id} className="certificate-card" onClick={() => setCertificate(c)}>
                  <div className={`certificate-preview has-image ${["olive", "pink", "cream"][i % 3]}`}>
                    <img src={c.thumbnail} alt={`${c.name} certificate preview`} loading="lazy" />
                  </div>
                  <div className="certificate-caption">
                    <span className="eyebrow">
                      {pad(i + 1)} / {c.category}
                    </span>
                    <h2>{c.name}</h2>
                    <div>
                      <span>
                        {c.issuer} · {c.date}
                      </span>
                      <Arrow diagonal />
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="learning-note">
              <span className="handwritten">Not finished learning. Not even close.</span>
              <Flower />
            </div>
          </section>
        )}
        {page === "contact" && (
          <section className="contact-page section-wrap">
            <span className="eyebrow">LET'S CONNECT</span>
            <div className="contact-title">
              <h1>
                Let's
                <br />
                <em>connect!</em>
              </h1>
              <Flower />
            </div>
            <div className="contact-layout">
              <div>
                <p>{contact.intro}</p>
                <div className="contact-status">
                  <span className="status-dot" /> {hero.availability}
                </div>
                <span className="handwritten">Say hi, I'm all ears.</span>
              </div>
              <div className="contact-links">
                <span className="eyebrow">DROP A HELLO IN MY INBOX</span>
                <a className="email-link" href={`mailto:${contact.email}`}>
                  {contact.email} <Arrow diagonal />
                </a>
                <button
                  className="copy-email"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(contact.email);
                      setCopied(true);
                    } catch {
                      setCopied(false);
                    }
                  }}
                >
                  {copied ? "Email copied to clipboard" : "Copy email address"}{" "}
                  <span>{copied ? "✓" : "+"}</span>
                </button>
                <div className="social-links">
                  <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>
                    Phone · {contact.phone} <Arrow diagonal />
                  </a>
                  {contact.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} <Arrow diagonal />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="footer">
        <a className="logo" href="#/">
          {site.logo}
          <span>.</span>
        </a>
        <span>{site.footerNote}</span>
        <span>
          © {new Date().getFullYear()} {site.name.toUpperCase()}
        </span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          BACK TO TOP ↑
        </button>
      </footer>
      {project && (
        <Modal close={() => setProject(null)} label={`${project.name} project details`}>
          <div className="project-modal">
            <div className="modal-heading">
              <span className="eyebrow">
                PROJECT / {pad(projectIndex(project) + 1)}
              </span>
              <span className="eyebrow">
                {project.category.toUpperCase()}
                {project.badge ? ` · ${project.badge.toUpperCase()}` : ""}
              </span>
            </div>
            <h2>
              {project.emoji ? `${project.emoji} ` : ""}
              {project.name}
            </h2>
            <div className="modal-intro">
              <p>{project.description}</p>
              <div>
                <span className="eyebrow">TOOLS & STACK</span>
                {project.tools.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="modal-art single">
              <ProjectArt project={project} />
            </div>
            {project.audio && (
              <div className="song-box">
                <span className="eyebrow">LISTEN</span>
                <audio controls preload="metadata" src={project.audio} />
                {project.lyrics && (
                  <>
                    <span className="eyebrow">LYRICS</span>
                    <pre className="lyrics">{project.lyrics}</pre>
                  </>
                )}
              </div>
            )}
            {project.details && (
              <div className="case-sections">
                {project.details.map((section, i) => (
                  <div key={section.heading}>
                    <span className="eyebrow">
                      {pad(i + 1)} / {section.heading.toUpperCase()}
                    </span>
                    <ul>
                      {section.items.map((item) => (
                        <Detail key={item.text} item={item} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <div className="modal-links">
                {project.links.map((l) => (
                  <LinkButton key={l.label} link={l} />
                ))}
              </div>
            )}
            <div className="modal-bottom">
              <span>THANKS FOR TAKING A LOOK.</span>
              <button
                className="button"
                onClick={() => {
                  setProject(projects[(projectIndex(project) + 1) % projects.length]);
                  document.querySelector("dialog")?.scrollTo(0, 0);
                }}
              >
                Next project <Arrow />
              </button>
            </div>
          </div>
        </Modal>
      )}
      {certificate && (
        <Modal close={() => setCertificate(null)} label={certificate.name}>
          <div className="certificate-modal">
            <span className="eyebrow">{certificate.category}</span>
            <h2>{certificate.name}</h2>
            <p>
              {certificate.issuer} · {certificate.date}
            </p>
            <img
              className="cert-modal-img"
              src={certificate.thumbnail}
              alt={`${certificate.name} certificate`}
            />
            <p>{certificate.description}</p>
            <div className="tags">
              {certificate.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="modal-links">
              <a className="button" href={certificate.pdf} target="_blank" rel="noopener noreferrer">
                View certificate <Arrow diagonal />
              </a>
              <a className="button" href={certificate.pdf} download>
                Download PDF
              </a>
              <button className="button" onClick={() => setCertificate(null)}>
                Back to certificates <Arrow />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
function ContactBanner() {
  return (
    <section className="contact-banner">
      <Flower />
      <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
      <h2>
        Let's make
        <br />
        <em>something good.</em>
      </h2>
      <a className="button primary" href="#/contact">
        Say hello <Arrow diagonal />
      </a>
      <span className="handwritten">Ideas, coffee, or a friendly hello. I'm all ears.</span>
    </section>
  );
}
export default App;
