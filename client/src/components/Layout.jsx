/* Lumière clinique éditoriale: navigation claire, bleu de confiance, détails doux et typographie éditoriale. */
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Clock3, Menu, Phone, ShieldPlus, X, ArrowUpRight, Instagram, Linkedin, Facebook } from "lucide-react";
import { assets, services } from "../data/clinicData";

const navigation = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Doctors", "/doctors"], ["Before & After", "/gallery"], ["Blog", "/blog"], ["Contact", "/contact"],
];

export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function TopBar() {
  return <div className="topbar"><div className="site-shell topbar-inner"><span><Phone size={14} /> (212) 555-0142</span><span><Clock3 size={14} /> Mon–Fri 08:00–18:00 · Sat 09:00–14:00</span><Link to="/emergency"><ShieldPlus size={14} /> Emergency guidance</Link></div></div>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 18); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  return <>
    <TopBar />
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-shell nav-wrap">
        <Link className="brand" to="/" aria-label="SmileCare Dental Clinic home"><img src={assets.logo} alt="" /><span><b>Smile</b>Care<small>Dental Clinic</small></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>)}</nav>
        <div className="nav-actions"><Link className="button button-small button-primary" to="/appointment">Book an Appointment <ArrowUpRight size={16} /></Link><button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X /> : <Menu />}</button></div>
      </div>
    </header>
    <div className={`mobile-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <nav aria-label="Mobile navigation">{navigation.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>)}<Link className="button button-primary mobile-appointment" to="/appointment">Book an Appointment <ArrowUpRight size={16} /></Link></nav>
    </div>
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="site-shell footer-grid">
      <div className="footer-intro"><Link className="brand brand-light" to="/"><img src={assets.logo} alt="" /><span><b>Smile</b>Care<small>Dental Clinic</small></span></Link><p>Modern, considered dental care with clear guidance at every step.</p><div className="socials"><a href="#instagram" aria-label="Instagram"><Instagram size={18} /></a><a href="#linkedin" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="#facebook" aria-label="Facebook"><Facebook size={18} /></a></div></div>
      <div><h3>Explore</h3><Link to="/about">Our approach</Link><Link to="/doctors">Meet the team</Link><Link to="/pricing">Pricing guide</Link><Link to="/blog">Dental journal</Link></div>
      <div><h3>Care</h3>{services.slice(0, 4).map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>)}<Link to="/emergency">Emergency dentistry</Link></div>
      <div><h3>Visit us</h3><p>120 Madison Avenue<br />New York, NY 10016</p><p><a href="tel:+12125550142">(212) 555-0142</a><br /><a href="mailto:care@smilecare.example">care@smilecare.example</a></p><p className="emergency-dot"><i /> Emergency guidance available</p></div>
    </div>
    <div className="site-shell footer-bottom"><span>© 2026 SmileCare Dental Clinic. All rights reserved.</span><span><a href="#privacy">Privacy Policy</a><a href="#terms">Terms & Conditions</a><a href="#cookies">Cookie Policy</a></span></div>
  </footer>;
}

export function PageHero({ eyebrow, title, lead, image, children }) {
  return <section className="page-hero"><div className="site-shell page-hero-grid"><div className="page-hero-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{lead}</p>{children}</div>{image && <div className="page-hero-image"><img src={image} alt="" /><span className="smile-arc" /></div>}</div></section>;
}

export function SectionHeading({ eyebrow, title, lead, align = "left" }) { return <div className={`section-heading ${align === "center" ? "align-center" : ""}`}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{lead && <p>{lead}</p>}</div>; }

export function EmptyFeedback() { return <section className="feedback-placeholder"><div className="feedback-symbol">“</div><div><p className="eyebrow">Patient voices</p><h3>Feedback is published with written consent only.</h3><p>We protect the privacy of every patient. Speak with our team if you would like to know more about the care experience we aim to provide.</p><Link className="text-link" to="/contact">Ask our team <ArrowUpRight size={15} /></Link></div></section>; }
