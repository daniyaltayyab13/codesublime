import Link from "next/link";
import { Mail, Phone } from "lucide-react";

export function Footer() {
  return <footer className="company-footer">
    <div className="section-shell footer-main">
      <div><p className="eyebrow">Build what matters</p><h2>Ready to move your product forward?</h2></div>
      <div className="footer-contact"><a href="mailto:info@codesublime.com"><Mail size={17}/> info@codesublime.com</a><a href="tel:+923019068155"><Phone size={17}/> +92 301 9068155</a><span>Sheraz Zia</span></div>
    </div>
    <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Code Sublime</span><span>codesublime.com</span><div><Link href="/services">Services</Link><Link href="/portfolio">Work</Link><Link href="/contact">Contact</Link></div></div>
  </footer>;
}
