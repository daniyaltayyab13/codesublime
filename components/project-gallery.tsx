"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { ProjectCover } from "@/components/project-cover";
import type { Project } from "@/lib/projects";

export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && closeProject();
    const syncWithHistory = () => {
      const slug = window.location.pathname.split("/projects/")[1];
      setActive(slug ? projects.find((project) => project.slug === slug) ?? null : null);
    };
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("popstate", syncWithHistory);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("popstate", syncWithHistory);
    };
  }, [projects]);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  function openProject(project: Project, replace = false) {
    setActive(project);
    window.history[replace ? "replaceState" : "pushState"]({ project: project.slug }, "", `/projects/${project.slug}`);
  }

  function closeProject() {
    setActive(null);
    if (window.location.pathname.startsWith("/projects/")) {
      window.history.back();
    }
  }

  function stepProject(direction: number) {
    if (!active) return;
    const index = projects.findIndex((project) => project.slug === active.slug);
    const next = projects[(index + direction + projects.length) % projects.length];
    openProject(next, true);
  }

  return (
    <>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="project-image-link"
              onClick={(event) => { event.preventDefault(); openProject(project); }}
              aria-label={`View ${project.title} case study`}
            >
              <ProjectCover project={project} />
            </Link>
            <div className="project-card-meta">
              <div>
                <p>{String(index + 1).padStart(2, "0")} / {project.category}</p>
                <h3>{project.title}</h3>
              </div>
              <button className="icon-button" onClick={() => openProject(project)} aria-label={`Open ${project.title}`} title="View case study">
                <ArrowUpRight size={18} />
              </button>
            </div>
            <p className="project-summary">{project.summary}</p>
          </article>
        ))}
      </div>

      {active && (
        <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && closeProject()}>
          <div className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <div className="dialog-toolbar">
              <span>{active.category} / {active.year}</span>
              <div className="dialog-actions">
                <button className="icon-button" onClick={() => stepProject(-1)} aria-label="Previous project" title="Previous project"><ChevronLeft size={18} /></button>
                <button className="icon-button" onClick={() => stepProject(1)} aria-label="Next project" title="Next project"><ChevronRight size={18} /></button>
                <button className="icon-button" onClick={closeProject} aria-label="Close project" title="Close"><X size={18} /></button>
              </div>
            </div>
            <div className="dialog-scroll">
              <div className="dialog-heading">
                <h2 id="dialog-title">{active.title}</h2>
                <p>{active.summary}</p>
              </div>
              <div className="project-media-gallery">
                {active.gallery.map((image, index) => (
                  <ProjectMedia key={`${image.alt}-${index}`} project={active} image={image} index={index} />
                ))}
              </div>
              <div className="case-study-grid">
                <section><p className="eyebrow">Challenge</p><p>{active.challenge}</p></section>
                <section><p className="eyebrow">Approach</p><p>{active.solution}</p></section>
                <section><p className="eyebrow">Outcome</p><p>{active.outcome}</p></section>
              </div>
              <div className="case-study-footer">
                <div><p className="eyebrow">Services</p><p>{active.services.join(" · ")}</p></div>
                <div><p className="eyebrow">Technology</p><p>{active.stack.join(" · ")}</p></div>
              </div>
              {active.liveUrl && (
                <a className="button button-dark store-link" href={active.liveUrl} target="_blank" rel="noreferrer">
                  {active.storeLabel ?? "View live product"} <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
