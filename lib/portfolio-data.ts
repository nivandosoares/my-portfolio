export const personal = {
  name: "Nivando Soares",
  title: "IT Infrastructure Analyst",
  location: "Irecê, Bahia, Brazil",
  email: "sidvandoni@gmail.com",
  github: "https://github.com/nivandosoares",
  linkedin: "https://www.linkedin.com/in/nivando",
}

export const introduction =
  "I keep networks and systems running in production, automate routine work, and build tools I can test and ship. My work ranges from diagnosing live ERP and connectivity incidents to publishing Linux packages."

export type Project = {
  id: string
  title: string
  label: string
  description: string
  evidence: string
  stack: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: "j2me-terminal",
    title: "J2ME Terminal",
    label: "Released software",
    description: "Run Java ME games in a Linux terminal. The rendering work improves detail at the same viewport size, including in ASCII.",
    evidence: "The 0.3.2 pre-release includes a .deb and checksums, with headless smoke tests across five renderers. The player builds on Asobou; a separate signed source package is on Debian Mentors for review, not in the Debian archive.",
    stack: ["Linux", "Python", "Java", "PTY tests", "Debian packaging"],
    links: [
      { label: "Pre-release and .deb", href: "https://github.com/nivandosoares/asobou/releases/tag/j2me-v0.3.2" },
      { label: "Source at release", href: "https://github.com/nivandosoares/asobou/tree/j2me-v0.3.2/j2me-terminal" },
      { label: "Debian Mentors", href: "https://mentors.debian.net/package/j2me-terminal/" },
    ],
  },
  {
    id: "routeros-failover",
    title: "MikroTik WAN Failover",
    label: "Production case study",
    description: "Configure a backup internet link so a site can stay connected when the primary route fails.",
    evidence: "I documented a two-link RouterOS setup and verified the router switched to the backup route when I disabled the primary route in a controlled test.",
    stack: ["RouterOS", "WAN", "Routing", "Netwatch"],
    links: [
      { label: "Read the case study (PT-BR)", href: "https://pt.linkedin.com/pulse/lidando-com-resili%C3%AAncia-em-redes-configurando-um-sistema-soares-gs0df" },
    ],
  },
  {
    id: "colaborar",
    title: "Colaborar A+",
    label: "Published browser extension",
    description: "Turn a university portal’s scattered activity data into a single semester summary.",
    evidence: "I built it to solve my own problem and published it for other students. It organizes course activity, scores, and dates for a quick overview.",
    stack: ["JavaScript", "Chrome Extensions", "Reporting"],
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/colaborar-a%2B/aigpjgbdkakibodbblbjfnnbgaajkbpn" },
      { label: "Source code", href: "https://github.com/nivandosoares/unopar_crawlerweb_extension" },
    ],
  },
  {
    id: "myos",
    title: "myOS",
    label: "Systems experiment",
    description: "A small x86 boot and kernel experiment with a tic-tac-toe demonstration.",
    evidence: "The repository shows assembly startup, a freestanding C kernel, VGA text output, and keyboard input. The build script assembles a GRUB image and launches it in QEMU.",
    stack: ["C", "Assembly", "GRUB", "QEMU"],
    links: [{ label: "Browse the code", href: "https://github.com/nivandosoares/myOS" }],
  },
]

export const work = [
  {
    title: "Production infrastructure",
    detail: "IT support and infrastructure at Acquaville Park Show / Grupo Cometa: live ERP and point-of-sale incidents, connectivity, VLANs, WAN redundancy, WireGuard, and operational handoff documentation.",
  },
  {
    title: "Linux operations and automation",
    detail: "Debian file-server support, Linux on Google Cloud, and Bash for routine diagnostics. On personal projects: Python, GitHub Actions, headless tests, and .deb releases.",
  },
  {
    title: "Web development",
    detail: "Full-stack work with Next.js, TypeScript, REST APIs, and Prisma at CoopTeam. Published Chrome tooling and a Next.js README generator.",
  },
]

export const education = [
  "Postgraduate specialization (lato sensu) in Systems Architecture and Engineering, UniCesumar (in progress; expected June 2028)",
  "Technology Degree in Systems Analysis and Development, UNOPAR (2025)",
]
