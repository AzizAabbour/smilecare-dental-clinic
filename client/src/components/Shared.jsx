/* Lumière clinique éditoriale: composants calmes, accessibles, avec des surfaces blanches et une animation retenue. */
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Check, CalendarDays } from "lucide-react";

export function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.Sparkles;
  return <motion.article className="service-card" whileHover={{ y: -6 }} transition={{ duration: 0.22 }}><div className="service-icon"><Icon size={23} /></div><p className="card-kicker">{service.eyebrow}</p><h3>{service.title}</h3><p>{service.description}</p><ul>{service.items.slice(0, 3).map(item => <li key={item}>{item}</li>)}</ul><Link to={`/services/${service.slug}`} className="text-link">Explore care <ArrowRight size={16} /></Link></motion.article>;
}

export function DoctorCard({ doctor }) {
  return <motion.article className="doctor-card" whileHover={{ y: -6 }} transition={{ duration: 0.22 }}><div className="doctor-photo"><img src={doctor.image} alt={`Portrait of ${doctor.name}`} /><span>{doctor.initials}</span></div><div className="doctor-card-copy"><p className="card-kicker">{doctor.role}</p><h3>{doctor.name}</h3><p>{doctor.bio}</p><div className="doctor-meta"><span>{doctor.experience}</span><span>{doctor.languages}</span></div><div className="card-actions"><Link className="text-link" to={`/doctors/${doctor.slug}`}>View profile <ArrowRight size={16} /></Link><Link className="icon-action" aria-label={`Book with ${doctor.name}`} to={`/appointment?doctor=${doctor.slug}`}><CalendarDays size={18} /></Link></div></div></motion.article>;
}

export function FAQList({ faqs }) {
  const [open, setOpen] = useState(0);
  return <div className="faq-list">{faqs.map((faq, i) => <article className={`faq-item ${open === i ? "open" : ""}`} key={faq.q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{faq.q}</span><ChevronDown size={20} /></button><AnimatePresence initial={false}>{open === i && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}><p>{faq.a}</p></motion.div>}</AnimatePresence></article>)}</div>;
}

export function Stat({ value, label }) { return <div className="stat"><strong>{value}</strong><span>{label}</span></div>; }

export function CheckList({ items }) { return <ul className="check-list">{items.map(item => <li key={item}><span><Check size={14} /></span>{item}</li>)}</ul>; }

export function LoadingButton({ loading, children, ...props }) { return <button {...props} disabled={loading || props.disabled} className={`button button-primary ${props.className || ""}`}>{loading ? <><span className="button-spinner" /> Sending…</> : children}</button>; }
