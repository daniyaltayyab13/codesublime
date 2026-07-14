"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Portfolio", "/portfolio"]];

export function Header({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <header className={`site-header ${dark ? "header-dark" : ""} ${scrolled ? "is-scrolled" : ""}`}>
    <Link href="/" className="wordmark" aria-label="Code Sublime home"><Image src="/brand/code-sublime-mark-light.svg" alt="" width={43} height={43} priority/><strong>Code Sublime</strong></Link>
    <nav className={open ? "nav-open" : ""} aria-label="Main navigation">
      {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link className="nav-contact" href="/contact" onClick={() => setOpen(false)}>Start a project</Link>
    </nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
  </header>;
}
