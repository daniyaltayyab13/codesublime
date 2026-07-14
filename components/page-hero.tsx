import { Header } from "@/components/header";
export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <><Header dark/><section className="page-hero"><div className="section-shell"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></div></section></>;
}
