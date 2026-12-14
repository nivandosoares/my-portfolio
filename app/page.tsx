import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react"
import PdfButton from "@/components/pdf-button"
import { education, introduction, personal, projects, work } from "@/lib/portfolio-data"

const nav = [
  { href: "#projects", label: "Work" },
  { href: "#technical-profile", label: "Experience" },
  { href: "#contact", label: "Contact" },
]

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#0d141a] text-[#edf3f0] selection:bg-[#9ae6ba] selection:text-[#0d141a]">
      <a className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-[#9ae6ba] focus:p-3 focus:text-black" href="#projects">Skip to work</a>
      <header className="border-b border-[#293941]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-5 gap-y-3 px-5 py-5 sm:px-9">
          <a href="#top" className="font-mono text-sm font-semibold tracking-wide text-[#9ae6ba]">NS / WORK</a>
          <nav aria-label="Main navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#b3c4c8]">
            {nav.map(({ href, label }) => <a key={href} href={href} className="hover:text-[#9ae6ba]">{label}</a>)}
          </nav>
          <PdfButton />
        </div>
      </header>

      <section id="introduction" aria-labelledby="intro-title" className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:px-9 sm:py-24 md:grid-cols-[minmax(0,1fr)_17rem] md:items-center">
        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-[#9ae6ba]">Linux / networks / automation</p>
          <h1 id="intro-title" className="text-balance text-5xl font-bold leading-[0.98] tracking-tight sm:text-7xl">{personal.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-[#a8c6d0]">{personal.title}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#b3c4c8]">{introduction}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-[#9ae6ba] px-4 py-3 text-sm font-bold text-[#0d141a] hover:bg-[#b9f4d0]">Selected work <ArrowDown size={16} aria-hidden /></a>
            <span className="font-mono text-xs text-[#b3c4c8]">{personal.location}</span>
          </div>
        </div>
        <aside aria-label="Areas of work" className="overflow-hidden rounded-xl border border-[#354a52] bg-[#141f27] font-mono text-sm">
          <div className="border-b border-[#354a52] px-5 py-3 text-xs uppercase tracking-wider text-[#a8c6d0]">Areas of work</div>
          <ul className="space-y-4 px-5 py-6 text-[#dce8e6]">
            <li><span className="mr-3 text-[#9ae6ba]">01</span> Production systems</li>
            <li><span className="mr-3 text-[#9ae6ba]">02</span> Network reliability</li>
            <li><span className="mr-3 text-[#9ae6ba]">03</span> Open-source tools</li>
          </ul>
        </aside>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="border-y border-[#293941] bg-[#111b23]">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-9">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9ae6ba]">01 / Portfolio</p>
          <h2 id="projects-title" className="mb-8 mt-2 text-3xl font-bold tracking-tight">Selected work</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.id} id={project.id} className="flex flex-col rounded-xl border border-[#354a52] bg-[#141f27] p-5 sm:p-7">
                <p className="font-mono text-xs uppercase tracking-wider text-[#9ae6ba]">{project.label}</p>
                <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-relaxed">{project.description}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#b3c4c8]">{project.evidence}</p>
                <ul aria-label="Technologies" className="mb-5 mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => <li key={item} className="rounded-md bg-[#22323d] px-2 py-1 font-mono text-xs text-[#c6dbe1]">{item}</li>)}
                </ul>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-3 border-t border-[#354a52] pt-4 text-sm">
                  {project.links.map((link) => <a key={link.href} href={link.href} className="inline-flex items-center gap-1 text-[#9ae6ba] underline underline-offset-4 hover:text-white">{link.label}<ArrowUpRight size={14} aria-hidden /></a>)}
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#b3c4c8]">More work: <a href="https://github.com/nivandosoares/readme_generator" className="text-[#9ae6ba] underline underline-offset-4">README Generator</a> · <a href={personal.github + "?tab=repositories"} className="text-[#9ae6ba] underline underline-offset-4">All repositories</a></p>
        </div>
      </section>

      <section id="technical-profile" aria-labelledby="experience-title" className="mx-auto max-w-5xl px-5 py-14 sm:px-9">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9ae6ba]">02 / Background</p>
        <h2 id="experience-title" className="mb-7 mt-2 text-3xl font-bold tracking-tight">Experience</h2>
        <div id="contributions" className="grid gap-4 sm:grid-cols-3">
          {work.map((item) => <article key={item.title} className="rounded-lg border border-[#293941] p-5"><h3 className="font-bold">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#b3c4c8]">{item.detail}</p></article>)}
        </div>
        <p className="mt-6 text-sm text-[#b3c4c8]">{education}</p>
      </section>

      <footer id="contact" className="border-t border-[#293941] bg-[#111b23]">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-9">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9ae6ba]">03 / Contact</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">Get in touch</h2>
          <div className="mt-5 flex flex-wrap gap-5 text-sm text-[#9ae6ba]">
            <a href={personal.linkedin} className="inline-flex items-center gap-2 underline underline-offset-4"><Linkedin size={16} aria-hidden />LinkedIn</a>
            <a href={personal.github} className="inline-flex items-center gap-2 underline underline-offset-4"><Github size={16} aria-hidden />GitHub</a>
            <a href={"mailto:" + personal.email} className="underline underline-offset-4">Email</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
