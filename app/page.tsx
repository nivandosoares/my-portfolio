import PdfButton from "@/components/pdf-button"
import { education, introduction, personal, projects, work } from "@/lib/portfolio-data"
import css from "./portfolio.module.css"

const contents = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Selected work" },
  { id: "references", label: "References" },
  { id: "contact", label: "Contact" },
]

const references = projects.flatMap((project) =>
  project.links.map((link, index) => ({
    ...link,
    id: `${project.id}-source-${index + 1}`,
    project: project.title,
  })),
)

export default function Home() {
  return (
    <div className={css.paper}>
      <a className={css.skip} href="#article">Skip to article</a>
      <header className={css.masthead}><a href="#article">Nivando Soares</a><span>Portfolio</span></header>
      <div className={css.layout}>
        <nav className={css.contents} aria-labelledby="contents-title">
          <h2 id="contents-title">Contents</h2>
          <ol>
            {contents.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
                {id === "projects" && (
                  <ol>{projects.map((project) => <li key={project.id}><a href={`#${project.id}`}>{project.title}</a></li>)}</ol>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <main id="article" className={css.article} tabIndex={-1}>
          <article aria-labelledby="article-title">
            <header id="introduction" className={css.articleHeader}>
              <h1 id="article-title">{personal.name}</h1>
              <div className={css.articleInfo}>
                <p>{personal.title} · {personal.location}</p>
                <PdfButton />
              </div>
            </header>
            <p className={css.lead}>{introduction}</p>

            <section id="experience" aria-labelledby="experience-title">
              <h2 id="experience-title">Experience</h2>
              <div id="technical-profile">
                {work.map((item) => <p key={item.title}><strong>{item.title}.</strong> {item.detail}</p>)}
              </div>
              <div id="contributions">
                <h3>Education</h3>
                <ul className={css.education}>
                  {education.map((qualification) => <li key={qualification}>{qualification}.</li>)}
                </ul>
              </div>
            </section>

            <section id="projects" aria-labelledby="projects-title">
              <h2 id="projects-title">Selected work</h2>
              {projects.map((project) => (
                <article key={project.id} id={project.id} aria-labelledby={`${project.id}-title`}>
                  <h3 id={`${project.id}-title`}>{project.title}</h3>
                  <p>
                    {project.description} {project.evidence}{" "}
                    {references.map((ref, index) => ref.project === project.title && (
                      <sup key={ref.id}><a href={`#${ref.id}`} aria-label={`Reference ${index + 1}: ${ref.label}`}>[{index + 1}]</a></sup>
                    ))}
                  </p>
                </article>
              ))}
              <p>Other projects include the <a href="https://github.com/nivandosoares/readme_generator">README Generator</a>. See also <a href={personal.github + "?tab=repositories"}>all public repositories</a>.</p>
            </section>

            <section id="references" aria-labelledby="references-title">
              <h2 id="references-title">References</h2>
              <ol className={css.references}>
                {references.map((ref) => <li key={ref.id} id={ref.id}>{ref.project}: <a href={ref.href}>{ref.label}</a></li>)}
              </ol>
            </section>
            <footer id="contact" aria-labelledby="contact-title">
              <h2 id="contact-title">Contact</h2>
              <p><a href={personal.linkedin}>LinkedIn</a> · <a href={personal.github}>GitHub</a> · <a href={`mailto:${personal.email}`}>Email</a></p>
            </footer>
          </article>
        </main>
      </div>
    </div>
  )
}
