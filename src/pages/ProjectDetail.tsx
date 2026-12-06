import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import { PROJECTS } from "../data/projects";
import { ContactButton, LiveProjectButton } from "../components/Buttons";
import FadeIn from "../components/FadeIn";
import SectionHeading from "../components/SectionHeading";
import { asset } from "../lib/assets";
import { useTitle } from "../hooks/useTitle";

function youtubeId(url: string) {
  const m = url.match(/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{6,})/);
  return m ? m[1] : null;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);
  useTitle(project ? project.name : "Project Not Found");
  if (!project) return <Navigate to="/work" replace />;

  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const initials = project.name
    .split(" ")
    .filter((w) => w[0] === w[0].toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div className="min-h-screen pt-32 pb-24 px-5 sm:px-8 md:px-10">
      <div className="max-w-6xl mx-auto">
      <FadeIn delay={0}>
        <Link to="/work" className="text-cyan text-sm uppercase tracking-widest mb-10 inline-block">
          Back to selected work
        </Link>
        <div className="grid sm:grid-cols-[9rem_1fr] md:grid-cols-[11rem_1fr] gap-6 sm:gap-10 items-start mb-8">
          {/* logo — the mark alone is enough to identify the brand, no backdrop needed
             to carry it; a small neutral card keeps dark wordmarks (Goodland, Geycci)
             legible against the page without reviving the old full-width gradient hero */}
          <div className="w-24 sm:w-full shrink-0">
            {project.logo ? (
              <div className="rounded-2xl bg-white/95 p-4 flex items-center justify-center shadow-lg">
                <img src={asset(project.logo)} alt={project.name} className="w-full h-auto max-h-16 sm:max-h-20 object-contain" />
              </div>
            ) : (
              <div className="rounded-2xl aspect-square flex items-center justify-center" style={{ background: project.gradient }}>
                <span className="font-black text-white/70 text-3xl sm:text-4xl select-none">{initials}</span>
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`w-1.5 h-1.5 rounded-full ${project.liveUrl ? "bg-[#28c840]" : "bg-[#febc2e]"}`} />
              <p className="text-cyan text-xs uppercase tracking-wider">{project.category}</p>
              <span className="text-white/25 text-xs">/</span>
              <p className="text-white/45 text-xs">{project.category.toLowerCase().includes("internal venture") ? "Martinez Knight venture" : "Client engagement"}</p>
              <span className="text-white/25 text-xs">/</span>
              <p className="text-white/45 text-xs">{project.liveUrl ? "Live" : "In development"}</p>
            </div>
            <SectionHeading as="h1" className="mb-6">
              {project.name}
            </SectionHeading>
            <p className="text-white/70 text-base sm:text-lg max-w-3xl leading-8 mb-8">{project.long}</p>
            {project.liveUrl && <LiveProjectButton label="Visit Live Site" href={project.liveUrl} />}
          </div>
        </div>
      </FadeIn>

      {/* reference links — shown up front, before scope of work; a visible
         preview above the label, not a plain text link easy to scroll past */}
      {project.links && (
        <FadeIn delay={0.1}>
          <div className="mb-14">
            <p className="text-cyan text-xs uppercase tracking-wider mb-5">Additional materials</p>
            <div className="flex flex-wrap gap-5">
              {project.links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-64 rounded-xl overflow-hidden border border-white/10 bg-white/[0.03] hover:border-cyan/40 transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-white/5 relative">
                    {l.thumbnail ? (
                      <img
                        src={l.thumbnail}
                        alt=""
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FileText className="text-white/25" size={32} />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 px-4 py-3">
                    <span className="text-sm text-white/75 group-hover:text-cyan transition-colors leading-snug">{l.label}</span>
                    <ExternalLink size={13} className="text-white/35 flex-shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* what we delivered */}
      {project.deliverables && (
        <FadeIn delay={0.12}>
          <div className="mb-14">
            <p className="text-cyan text-xs uppercase tracking-wider mb-3">Scope of work</p>
            <h2 className="text-white text-2xl font-semibold mb-5">What the engagement covered</h2>
            <div className="flex flex-wrap gap-2.5">
              {project.deliverables.map((d) => (
                <span
                  key={d}
                  className="text-sm text-white/80 px-4 py-2 rounded-full border border-white/15 bg-white/[0.03]"
                >
                  {d}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>
      )}

      {/* role + key contributions (internal ventures like HubConnect) */}
      {project.role && (
        <FadeIn delay={0.13}>
          <div className="max-w-4xl mb-14">
            <p className="text-cyan text-xs uppercase tracking-wider mb-2">Venture leadership</p>
            <p className="text-white text-sm mb-6">{project.role}</p>
            {project.contributions && (
              <>
                <p className="text-white text-xl font-semibold mb-4">Key contributions</p>
                <ul className="flex flex-col gap-2.5">
                  {project.contributions.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-white/70 text-sm leading-relaxed">
                      <span className="text-cyan flex-shrink-0 mt-1">→</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </FadeIn>
      )}

      {/* pitch video */}
      {project.videoUrl && youtubeId(project.videoUrl) && (
        <FadeIn delay={0.14}>
          <div className="max-w-4xl mb-14">
            <p className="text-cyan text-xs uppercase tracking-wider mb-3">Project presentation</p>
            <div className="rounded-2xl overflow-hidden aspect-video border border-white/10">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId(project.videoUrl)}`}
                title={`${project.name} pitch video`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </FadeIn>
      )}

      {project.stats && (
        <FadeIn delay={0.16}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mb-16">
            {project.stats.map((s) => (
              <div key={s.label} className="border-t border-white/15 pt-4">
                <div className="text-cyan font-black text-2xl sm:text-3xl mb-1">{s.value}</div>
                <div className="text-muted text-xs leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      )}

      <FadeIn delay={0.2}>
        <div className="flex flex-wrap items-center gap-6">
          <ContactButton label="Discuss a similar project" href={`/contact?service=${encodeURIComponent(project.name + " related project")}&source=project-case-study`} />
          <Link
            to={`/work/${next.slug}`}
            className="group flex items-center gap-1.5 text-white/60 hover:text-cyan text-sm uppercase tracking-widest transition-colors"
          >
            Next: {next.name}
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </FadeIn>
      </div>
    </div>
  );
}
