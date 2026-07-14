import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { notFound } from "next/navigation";
import { ProjectMedia } from "@/components/project-media";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="project-page">
      <nav className="project-page-nav"><Link href="/portfolio"><ArrowLeft size={18} /> All work</Link><Link href="/" className="wordmark"><Image src="/brand/code-sublime-mark.svg" alt="" width={43} height={43}/><strong>Code Sublime</strong></Link></nav>
      <header className="project-page-heading"><p className="eyebrow">{project.category} / {project.year}</p><h1>{project.title}</h1><p>{project.summary}</p></header>
      <div className="project-media-gallery project-page-gallery">
        {project.gallery.map((image, index) => <ProjectMedia key={`${image.alt}-${index}`} project={project} image={image} index={index} />)}
      </div>
      <div className="case-study-grid project-page-copy">
        <section><p className="eyebrow">Challenge</p><p>{project.challenge}</p></section>
        <section><p className="eyebrow">Approach</p><p>{project.solution}</p></section>
        <section><p className="eyebrow">Outcome</p><p>{project.outcome}</p></section>
      </div>
      <div className="project-page-details"><div><p className="eyebrow">Services</p><p>{project.services.join(" · ")}</p></div><div><p className="eyebrow">Technology</p><p>{project.stack.join(" · ")}</p></div></div>
      {project.liveUrl && <a className="button button-dark store-link" href={project.liveUrl} target="_blank" rel="noreferrer">{project.storeLabel ?? "View live product"} <ArrowUpRight size={17} /></a>}
      <section className="project-next"><p className="eyebrow">Have something similar in mind?</p><h2>Let’s talk about the outcome.</h2><a className="button button-dark" href="mailto:info@codesublime.com"><Mail size={17} /> Start a conversation</a></section>
    </main>
  );
}
