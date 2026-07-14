import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Code2, Layers3, Smartphone } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProjectGallery } from "@/components/project-gallery";
import { projects } from "@/lib/projects";

export default function Home() {
  return <main id="top">
    <section className="hero company-hero">
      <Image src="/images/workspace.png" alt="Code Sublime digital product workspace" fill priority sizes="100vw" className="hero-image"/>
      <div className="hero-shade"/><Header/>
      <div className="hero-content"><p className="availability"><span/> Web · Mobile · Cloud</p><h1>We build software<br/>that moves business.</h1><p className="hero-copy">Code Sublime designs and engineers dependable digital products—from ambitious SaaS platforms to mobile experiences used in the real world.</p><div className="hero-actions"><Link className="button button-accent" href="/contact">Start a project <ArrowRight size={17}/></Link><Link className="text-link text-link-light" href="/portfolio">Explore our work <ArrowRight size={17}/></Link></div></div>
      <div className="hero-proof"><span>01 / Product thinking</span><span>02 / Senior engineering</span><span>03 / Reliable delivery</span></div>
    </section>
    <section className="intro section-shell"><p className="section-index">01 / What we do</p><div className="intro-statement"><h2>Complex ideas, shaped into software people enjoy using.</h2><p>We partner with growing companies to plan, design, build, and evolve digital products. Clear communication and sound engineering stay at the centre of every engagement.</p></div></section>
    <section className="home-services section-shell"><article><Code2/><span>01</span><h3>Web applications</h3><p>Fast, scalable platforms built around real business workflows.</p></article><article><Smartphone/><span>02</span><h3>Mobile products</h3><p>Focused native and cross-platform experiences for iOS and Android.</p></article><article><Layers3/><span>03</span><h3>Cloud & backend</h3><p>Secure APIs, data systems, integrations, and cloud infrastructure.</p></article></section>
    <section className="work-section section-shell"><div className="section-heading"><div><p className="eyebrow">Featured work</p><h2>Products built for impact</h2></div><p>Selected SaaS, enterprise, hospitality, education, healthcare, telecom and financial products.</p></div><ProjectGallery projects={projects.slice(0,5)}/><div className="center-action"><Link className="button button-dark" href="/portfolio">View all projects <ArrowRight size={17}/></Link></div></section>
    <section className="company-statement"><div className="section-shell statement-grid"><p className="section-index light-index">02 / Why Code Sublime</p><div><h2>A delivery partner that thinks beyond the ticket.</h2><p>We connect product goals, user needs, and technical decisions so the result works today and remains ready for tomorrow.</p><div className="principles light"><span><Check size={17}/> Business-first thinking</span><span><Check size={17}/> Transparent collaboration</span><span><Check size={17}/> Maintainable systems</span></div></div></div></section>
    <Footer/>
  </main>;
}
