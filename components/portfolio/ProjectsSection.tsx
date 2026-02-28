import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

type Project = {
  title: string;
  description: string;
  preview: string;
  tech: string[];
  github?: string;
  live?: string;
};

type Props = {
  project: Project;
};

const PROJECTS: Project[] = [
  {
    title: "Mathopen Kattepensjonat",
    description:
      "Fullstack bookingsystem utviklet fra idé til produksjon. Løsningen inkluderer SEO-optimalisert innhold, autentisering med e-postbekreftelse, GDPR-tilpasset brukerområde, administrasjon av katter og bookinger, tilgjengelighetslogikk for datoer, e-postvarsling og et admin-grensesnitt for drift og godkjenning. Bygget med fokus på sikkerhet, datavalidering, forretningslogikk og stabil drift.",
    preview: "mathopenkattepensjonat",
    tech: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Tailwind",
      "Resend",
      "Vercel",
      "DNS",
      "Booking forretningslogikk",
      "Autentisering",
      "Admin-grensesnittet",
    ],
    github: "https://github.com/Sebastianmoldrup/mathopenkattepensjonat",
    live: "https://mathopenkattepensjonat.no",
  },
  {
    title: "Tour de Møhlenpris (Fagprøve)",
    description:
      "Administrativt system utviklet for å automatisere en tidligere manuell prosess. Løsningen henter og transformerer CSV-data fra Google Sheets, sorterer og strukturerer informasjonen i et dashboard, og gir mulighet for redigering samt generering av utskriftsvennlig visning. (Admin-grensesnittet er ikke offentlig tilgjengelig.)",
    preview: "tourdemohlenpris",
    tech: [
      "Next.js",
      "Tailwind",
      "Supabase",
      "Vercel",
      "Google API",
      "CSV parsing",
      "Datahåndtering",
      "Autentisering",
      "Admin-grensesnittet",
      "Utskriftsvennlig visning",
    ],
    github: "https://github.com/Sebastianmoldrup/tour-de-mohlenpris",
    live: "https://tour-de-mohlenpris.vercel.app/",
  },
  {
    title: "Effektiv Markedsføring",
    description:
      "En statisk hjemmeside for lærlingbedriften Effektiv Markedsføring, bygget for å vise frem tjenester og kontaktinformasjon på en enkel og elegant måte.",
    preview: "effektivmarkedsforing",
    tech: ["Astro.js", "Tailwind"],
    live: "https://effektivmarkedsforing.no",
  },
];

const ProjectsSection = () => {
  return (
    <section className="py-24 px-6" id="projects">
      <div className="max-w-5xl mx-auto space-y-12">
        <h2 className="text-3xl font-semibold">Utvalgte prosjekter</h2>

        <div className="mt-10 px-4 sm:px-6">
          <div
            className="mx-auto w-full max-w-none
                        md:px-0
                        md:mx-[calc(50%-50vw)]
                        md:w-screen"
          >
            <div className="mx-auto max-w-6xl">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((p) => (
                  <ProjectCard key={p.title} project={p} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border bg-background/60 backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* Preview */}
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <video
          className="h-full w-full object-coverl transition duration-300 group-hover:scale-[1.02]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={`/projects/${project.preview}.webm`} type="video/webm" />
          <source src={`/projects/${project.preview}.mp4`} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Top-right links */}
        <div className="absolute right-3 top-3 flex gap-2">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`Åpne live: ${project.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-background/80 text-muted-foreground backdrop-blur hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`Åpne GitHub: ${project.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border bg-background/80 text-muted-foreground backdrop-blur hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-medium leading-snug tracking-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge
              key={t}
              variant="secondary"
              className="px-2 py-0.5 text-[11px]"
            >
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectsSection;
