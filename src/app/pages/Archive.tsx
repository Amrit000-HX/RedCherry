import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
   GOOGLE FONTS — Lato (inline injection, safe in React)
───────────────────────────────────────────────────────────────────────────── */
const FontLoader = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap');

    /* Archive-specific overrides */
    .arc-serif {
      font-family: 'Times New Roman', Times, serif;
      font-weight: 300;
    }
    .arc-sans {
      font-family: 'Lato', sans-serif;
    }
    .arc-border {
      border-color: rgba(245, 241, 232, 0.3);
    }
    .arc-line {
      background-color: rgba(245, 241, 232, 0.3);
    }

    /* Fade-in-up keyframe */
    @keyframes arcFadeUp {
      from { opacity: 0; transform: translateY(32px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .arc-fade-up {
      animation: arcFadeUp 1s ease-out both;
    }

    /* Scroll indicator pulse */
    @keyframes scrollPulse {
      0%, 100% { opacity: 0.4; transform: scaleY(1); }
      50%       { opacity: 1;   transform: scaleY(1.3); }
    }
    .arc-scroll-line {
      animation: scrollPulse 2s ease-in-out infinite;
    }

    /* Timeline line draw */
    @keyframes lineDraw {
      from { transform: scaleY(0); }
      to   { transform: scaleY(1); }
    }
  `}</style>
);

/* ─────────────────────────────────────────────────────────────────────────────
   PALETTE
───────────────────────────────────────────────────────────────────────────── */
const C = {
  black:   '#000000',
  charcoal:'#1a1a1a',
  cream:   '#f5f1e8',
  red:     '#C72A09',
  green:   '#31EF07',
};

/* ─────────────────────────────────────────────────────────────────────────────
   TIMELINE DATA
───────────────────────────────────────────────────────────────────────────── */
interface Milestone {
  year: string;
  era: string;
  chapter: string;
  title: string;
  caption: string;
  body: string;
  image: string;
  imageAlt: string;
  tag: string;
  align: 'left' | 'right';
  stat?: { value: string; label: string };
}

const milestones: Milestone[] = [
  {
    year: '2003',
    era: 'THE BEGINNING',
    chapter: 'Chapter I',
    title: 'A Single Room, A Single Dream',
    caption: 'RedCherry Clinic — Founded on Faith & Purpose',
    body: 'What began as a modest 3-room clinic on Marigold Street with two general practitioners and a single nurse became the seed of everything RedCherry stands for today. Dr. Arjun Mehta and Dr. Priya Nair opened the doors with nothing but a vision — to make compassionate, quality care accessible to all.',
    image: '/archive-clinic.png',
    imageAlt: 'RedCherry Clinic founding location, 2003',
    tag: 'FOUNDING',
    align: 'right',
    stat: { value: '3', label: 'Consultation Rooms' },
  },
  {
    year: '2006',
    era: 'FIRST EXPANSION',
    chapter: 'Chapter II',
    title: 'Growing Roots, Growing Reach',
    caption: 'The first expansion — 10 beds, radiology & pathology added',
    body: 'Three years after founding, patient demand outgrew the clinic walls. RedCherry leased the adjacent building, doubling its footprint. An in-house X-ray unit, a basic pathology lab, and a 10-bed observation ward were inaugurated — the first steps toward becoming a full-service medical institution.',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'First expansion wing construction, 2006',
    tag: 'EXPANSION',
    align: 'left',
    stat: { value: '10', label: 'Inpatient Beds' },
  },
  {
    year: '2009',
    era: 'HOSPITAL STATUS',
    chapter: 'Chapter III',
    title: 'From Clinic to Hospital',
    caption: 'Government hospital registration — a turning point',
    body: 'After six years of relentless service, RedCherry was officially granted multi-specialty hospital status by the State Medical Board. A new four-storey purpose-built structure was inaugurated with 50 beds, a surgical theatre, and a dedicated ICU. The name board above the entrance was changed from "Clinic" to "Hospital" — a moment that brought tears to the founders\' eyes.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'New hospital building inauguration, 2009',
    tag: 'MILESTONE',
    align: 'right',
    stat: { value: '50', label: 'Hospital Beds' },
  },
  {
    year: '2012',
    era: 'EMERGENCY WING',
    chapter: 'Chapter IV',
    title: 'Always Ready, Always There',
    caption: 'RedCherry Emergency Wing — 24/7 trauma response',
    body: 'The city\'s rapid population growth demanded a dedicated emergency facility. RedCherry constructed a 6-bay trauma centre with a dedicated ambulance fleet. Response time dropped to under 5 minutes within a 10km radius. The Emergency Wing became one of the most trusted in the region within its first year of operation.',
    image: 'https://images.unsplash.com/photo-1590435889753-2e452a26569e?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'Emergency wing and ambulance fleet, 2012',
    tag: 'EMERGENCY',
    align: 'left',
    stat: { value: '<5min', label: 'Avg Response Time' },
  },
  {
    year: '2015',
    era: 'CRITICAL CARE',
    chapter: 'Chapter V',
    title: 'The Age of Precision Medicine',
    caption: 'ICU expansion, robotic surgery suite, and oncology launch',
    body: 'RedCherry invested in its most ambitious expansion yet — a 20-bed ICU, two robotic-assisted operating theatres, and a full oncology department. International specialists joined the team. The hospital began attracting patients from neighbouring states, cementing its reputation as a centre of excellence.',
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'ICU monitoring station expansion, 2015',
    tag: 'CRITICAL CARE',
    align: 'right',
    stat: { value: '20', label: 'ICU Beds' },
  },
  {
    year: '2018',
    era: 'CERTIFICATION',
    chapter: 'Chapter VI',
    title: 'Standards That Speak for Themselves',
    caption: 'Joint Commission International certification — ISO 27001',
    body: 'After two years of rigorous process reform and quality audits, RedCherry Hospital achieved Joint Commission International (JCI) accreditation — a certification held by fewer than 1% of hospitals globally. ISO 27001 compliance followed, securing patient data infrastructure and earning the trust of international insurance bodies.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'JCI certification ceremony, 2018',
    tag: 'CERTIFICATION',
    align: 'left',
    stat: { value: 'JCI', label: 'Accredited' },
  },
  {
    year: '2020',
    era: 'DIGITAL TRANSFORMATION',
    chapter: 'Chapter VII',
    title: 'Intelligence at the Bedside',
    caption: 'AI diagnostics, digital EMR platform & telemedicine launch',
    body: 'While the world grappled with a global health crisis, RedCherry pivoted boldly into digital healthcare. An AI-powered diagnostic engine was deployed across all departments, a fully integrated EMR platform went live, and telemedicine consultations reached over 50,000 patients in a single year. Technology became medicine\'s most powerful ally.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200&auto=format&fit=crop',
    imageAlt: 'AI diagnostic system deployment, 2020',
    tag: 'DIGITAL',
    align: 'right',
    stat: { value: '50K+', label: 'Telehealth Consults' },
  },
  {
    year: '2024',
    era: 'THE FLAGSHIP',
    chapter: 'Chapter VIII',
    title: 'RedCherry — A Landmark Institution',
    caption: 'New tower block, 300-bed capacity, TIER III data centre',
    body: 'The new tower block, rising 12 storeys above the original clinic site, was inaugurated in 2024. With 300 beds, 6 operation theatres, a TIER III data centre, a research wing, and an onsite medical college affiliation, RedCherry Hospital became the flagship institution of the region — carrying the same values that guided it from a single room two decades prior.',
    image: '/archive-hero.png',
    imageAlt: 'RedCherry Hospital flagship campus aerial, 2024',
    tag: 'PRESENT',
    align: 'left',
    stat: { value: '300', label: 'Bed Capacity' },
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   SCROLL-ANIMATED TIMELINE CARD
───────────────────────────────────────────────────────────────────────────── */
function MilestoneCard({ m, index }: { m: Milestone; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const isLeft = m.align === 'left';

  return (
    <div ref={cardRef} className="relative grid grid-cols-1 lg:grid-cols-2 gap-0" style={{ opacity: 0 }}>
      {/* Image side */}
      <div
        className={`relative overflow-hidden ${isLeft ? 'lg:order-1' : 'lg:order-2'}`}
        style={{ aspectRatio: '4/3' }}
      >
        <img
          src={m.image}
          alt={m.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          style={{ filter: 'contrast(1.1) brightness(0.85)' }}
          loading="lazy"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }}
        />
        {/* Year watermark */}
        <div
          className="absolute bottom-6 left-6 arc-serif"
          style={{ fontSize: '96px', lineHeight: 1, color: C.cream, opacity: 0.08, userSelect: 'none' }}
        >
          {m.year}
        </div>
        {/* Tag */}
        <div
          className="absolute top-5 left-5 arc-sans"
          style={{
            fontSize: '9px', letterSpacing: '0.35em', color: C.cream, opacity: 0.7,
            border: `1px solid ${C.cream}`, borderColor: `rgba(245,241,232,0.3)`,
            padding: '4px 10px', textTransform: 'uppercase',
          }}
        >
          {m.tag}
        </div>
        {/* Stat */}
        {m.stat && (
          <div
            className="absolute bottom-5 right-5 text-right"
          >
            <div className="arc-serif" style={{ fontSize: '36px', color: C.cream, lineHeight: 1 }}>{m.stat.value}</div>
            <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.5, letterSpacing: '0.3em', textTransform: 'uppercase', marginTop: '4px' }}>{m.stat.label}</div>
          </div>
        )}
      </div>

      {/* Text side */}
      <div
        className={`flex flex-col justify-center px-12 py-16 ${isLeft ? 'lg:order-2' : 'lg:order-1'}`}
        style={{ backgroundColor: index % 2 === 0 ? C.black : C.charcoal }}
      >
        {/* Chapter + Year */}
        <div className="flex items-center gap-6 mb-8">
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.35em', textTransform: 'uppercase' }}>
            {m.chapter}
          </div>
          <div style={{ flex: 1, height: '1px', backgroundColor: `rgba(245,241,232,0.15)` }} />
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.35em' }}>
            {m.year}
          </div>
        </div>

        {/* Era label */}
        <div className="arc-sans mb-4" style={{ fontSize: '10px', color: C.red, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
          {m.era}
        </div>

        {/* Title */}
        <h3
          className="arc-serif mb-3"
          style={{ fontSize: 'clamp(28px, 3vw, 46px)', color: C.cream, letterSpacing: '-0.01em', lineHeight: 1.15 }}
        >
          {m.title}
        </h3>

        {/* Caption */}
        <div
          className="arc-sans mb-8"
          style={{ fontSize: '11px', color: C.cream, opacity: 0.5, letterSpacing: '0.2em', fontStyle: 'italic', textTransform: 'uppercase' }}
        >
          — {m.caption}
        </div>

        {/* Divider */}
        <div style={{ width: '40px', height: '1px', backgroundColor: `rgba(245,241,232,0.3)`, marginBottom: '24px' }} />

        {/* Body */}
        <p
          className="arc-sans leading-relaxed"
          style={{ fontSize: '13px', color: C.cream, opacity: 0.65, maxWidth: '480px', lineHeight: '1.9' }}
        >
          {m.body}
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   ARCHIVE PAGE
───────────────────────────────────────────────────────────────────────────── */
const Archive = () => {
  const heroTextRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  // Hero text entrance
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current.children,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.18, delay: 0.3 }
        );
      }
      // Timeline spine draw
      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            duration: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: timelineLineRef.current,
              start: 'top 90%',
              end: 'bottom 10%',
              scrub: 1,
            },
          }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ backgroundColor: C.black, color: C.cream, minHeight: '100vh' }}>
      <FontLoader />

      {/* ══════════════════════════════════════════════════════════════
          HERO — Full-screen drone shot
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative w-full" style={{ height: '100vh', overflow: 'hidden' }}>
        {/* Drone photo */}
        <img
          src="/archive-hero.png"
          alt="RedCherry Hospital — Drone aerial shot"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: 'contrast(1.12) brightness(0.55)' }}
        />

        {/* Top gradient for nav blend */}
        <div
          className="absolute inset-x-0 top-0"
          style={{ height: '200px', background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)' }}
        />

        {/* Bottom gradient */}
        <div
          className="absolute inset-x-0 bottom-0"
          style={{ height: '55%', background: 'linear-gradient(to top, #000000 0%, rgba(0,0,0,0.6) 50%, transparent 100%)' }}
        />

        {/* Corner coordinates — editorial detail */}
        <div
          className="absolute top-32 left-12 arc-sans"
          style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.3em', textTransform: 'uppercase' }}
        >
          12°58'22"N — 77°41'05"E
        </div>
        <div
          className="absolute top-32 right-12 arc-sans"
          style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.3em', textTransform: 'uppercase' }}
        >
          Est. 2003 — v4.0.0
        </div>

        {/* Hero text — bottom-left aligned */}
        <div
          ref={heroTextRef}
          className="absolute bottom-0 left-0 px-12 pb-20"
          style={{ maxWidth: '820px' }}
        >
          {/* Eyebrow */}
          <div
            className="arc-sans mb-6"
            style={{ fontSize: '9px', color: C.cream, opacity: 0, letterSpacing: '0.4em', textTransform: 'uppercase' }}
          >
            REDCHERRY HOSPITAL — ARCHIVE & LEGACY
          </div>

          {/* Main headline */}
          <h1
            className="arc-serif mb-6"
            style={{
              fontSize: 'clamp(52px, 7vw, 96px)',
              color: C.cream,
              lineHeight: 0.95,
              letterSpacing: '-0.02em',
              fontStyle: 'italic',
              opacity: 0,
            }}
          >
            From a Single<br />Room to a{' '}
            <em style={{ color: C.red, fontStyle: 'normal' }}>Legacy.</em>
          </h1>

          {/* Sub */}
          <p
            className="arc-sans mb-10"
            style={{ fontSize: '13px', color: C.cream, opacity: 0, maxWidth: '480px', lineHeight: '1.8', letterSpacing: '0.05em' }}
          >
            Two decades of purpose. Every milestone, every wing, every life saved — chronicled here as testament to what unwavering vision can build.
          </p>

          {/* CTA */}
          <Link
            to="#timeline"
            className="inline-flex items-center gap-4 arc-sans"
            style={{
              fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase',
              color: C.cream, border: `1px solid rgba(245,241,232,0.4)`,
              padding: '14px 28px', transition: 'all 0.5s ease', opacity: 0,
              textDecoration: 'none', display: 'inline-flex',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = C.cream;
              (e.currentTarget as HTMLElement).style.color = C.black;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
              (e.currentTarget as HTMLElement).style.color = C.cream;
            }}
          >
            Explore the Journey <ArrowRight size={12} />
          </Link>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <div
            className="arc-sans arc-scroll-line"
            style={{ fontSize: '8px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase' }}
          >
            Scroll
          </div>
          <div style={{ width: '1px', height: '48px', backgroundColor: C.cream, opacity: 0.3 }} className="arc-scroll-line" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          INTRO MANIFESTO
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="timeline"
        className="relative px-12 py-32"
        style={{ backgroundColor: C.charcoal }}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="lg:col-span-3"
          >
            <div className="arc-sans mb-4" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
              [001] THE ARCHIVE
            </div>
            <div style={{ width: '1px', height: '80px', backgroundColor: `rgba(245,241,232,0.25)` }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.2 }}
            className="lg:col-span-9"
          >
            <h2
              className="arc-serif"
              style={{
                fontSize: 'clamp(36px, 5vw, 68px)',
                color: C.cream,
                lineHeight: 1.1,
                letterSpacing: '0.01em',
                fontStyle: 'italic',
                fontWeight: 300,
              }}
            >
              "We did not build a hospital.<br />
              We built a{' '}
              <span style={{ color: C.red }}>promise</span>{' '}
              — and then kept it,<br />
              every single day."
            </h2>
            <div className="arc-sans mt-8" style={{ fontSize: '10px', color: C.cream, opacity: 0.4, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
              — Dr. Arjun Mehta, Co-Founder, RedCherry Hospital
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          QUICK STATS RIBBON
      ══════════════════════════════════════════════════════════════ */}
      <div
        style={{
          borderTop: `1px solid rgba(245,241,232,0.1)`,
          borderBottom: `1px solid rgba(245,241,232,0.1)`,
          backgroundColor: C.black,
        }}
      >
        <div className="max-w-[1400px] mx-auto px-12 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x" style={{ borderColor: 'rgba(245,241,232,0.1)' }}>
            {[
              { value: '20+', label: 'Years of Service' },
              { value: '300', label: 'Inpatient Beds' },
              { value: '47', label: 'Specialist Physicians' },
              { value: 'JCI', label: 'Internationally Accredited' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="flex flex-col gap-2 px-10 py-6"
              >
                <div className="arc-serif" style={{ fontSize: '48px', color: C.cream, lineHeight: 1 }}>{s.value}</div>
                <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.35em', textTransform: 'uppercase' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════
          MILESTONE TIMELINE
      ══════════════════════════════════════════════════════════════ */}
      <section style={{ backgroundColor: C.black }}>
        {/* Section label */}
        <div
          className="max-w-[1400px] mx-auto px-12 pt-24 pb-16 flex items-center gap-8"
        >
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.4em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            [002] THE JOURNEY
          </div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(245,241,232,0.12)' }} />
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
            2003 — 2024
          </div>
        </div>

        {/* Milestone cards */}
        <div className="flex flex-col" style={{ gap: '2px' }}>
          {milestones.map((m, i) => (
            <MilestoneCard key={m.year} m={m} index={i} />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          EDITORIAL HERITAGE SECTION
      ══════════════════════════════════════════════════════════════ */}
      <section
        className="relative"
        style={{ backgroundColor: C.charcoal }}
      >
        <div className="max-w-[1400px] mx-auto px-12 pt-28 pb-8 flex items-center gap-8">
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.4em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            [003] THE LEGACY
          </div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(245,241,232,0.12)' }} />
        </div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="flex flex-col justify-center px-12 py-24"
          >
            <div className="arc-sans mb-8" style={{ fontSize: '10px', color: C.red, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
              Heritage & Values
            </div>
            <h2
              className="arc-serif"
              style={{ fontSize: 'clamp(44px, 5.5vw, 80px)', color: C.cream, lineHeight: 1.05, letterSpacing: '-0.02em', fontStyle: 'italic', fontWeight: 300 }}
            >
              Built on<br />
              Care.<br />
              <span style={{ color: C.red }}>Driven by</span><br />
              Purpose.
            </h2>
            <div style={{ width: '48px', height: '1px', backgroundColor: 'rgba(245,241,232,0.3)', margin: '36px 0' }} />
            <p
              className="arc-sans"
              style={{ fontSize: '13px', color: C.cream, opacity: 0.6, lineHeight: '1.9', maxWidth: '420px' }}
            >
              RedCherry's heritage is not measured in bricks or beds — it is measured in the thousands of lives restored, the families reunited, and the trust that has compounded over two decades of unwavering service.
            </p>
            <p
              className="arc-sans mt-6"
              style={{ fontSize: '13px', color: C.cream, opacity: 0.6, lineHeight: '1.9', maxWidth: '420px' }}
            >
              Our founders' belief was simple: great medicine is human medicine. That belief is encoded in every protocol, every hallway, and every handshake between our doctors and their patients.
            </p>
            <div
              className="mt-12 flex items-center gap-4 arc-sans"
              style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.35em', textTransform: 'uppercase' }}
            >
              <div className="size-2 rounded-full" style={{ backgroundColor: '#31EF07' }} />
              JOINT COMMISSION CERTIFIED
            </div>
          </motion.div>

          {/* Right — grayscale image with Legacy watermark */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            className="relative overflow-hidden"
            style={{ aspectRatio: '3/4' }}
          >
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop"
              alt="RedCherry Hospital heritage"
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(100%) contrast(1.15) brightness(0.7)' }}
            />
            {/* Legacy watermark */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <span
                className="arc-serif"
                style={{
                  fontSize: 'clamp(80px, 14vw, 200px)',
                  color: C.cream,
                  opacity: 0.08,
                  userSelect: 'none',
                  letterSpacing: '0.05em',
                  fontStyle: 'italic',
                }}
              >
                Legacy
              </span>
            </div>
            {/* Dark overlay */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, transparent 60%)' }}
            />
            {/* Year tag */}
            <div
              className="absolute bottom-8 right-8 arc-sans"
              style={{ fontSize: '9px', color: C.cream, opacity: 0.5, letterSpacing: '0.35em', textTransform: 'uppercase' }}
            >
              2003 — PRESENT
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FUTURE VISION
      ══════════════════════════════════════════════════════════════ */}
      <section className="relative" style={{ backgroundColor: C.black }}>
        <div className="max-w-[1400px] mx-auto px-12 pt-28 pb-8 flex items-center gap-8">
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.4em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            [004] THE FUTURE
          </div>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(245,241,232,0.12)' }} />
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.35, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
            VISION 2030
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image — full bleed */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="relative overflow-hidden order-2 lg:order-1"
            style={{ minHeight: '520px' }}
          >
            <img
              src="/archive-future.png"
              alt="RedCherry Hospital Vision 2030 — Multi-campus expansion"
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0.7) contrast(1.1)' }}
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.4) 0%, transparent 60%)' }}
            />
            <div
              className="absolute bottom-8 left-8 arc-sans"
              style={{ fontSize: '9px', color: C.cream, opacity: 0.5, letterSpacing: '0.35em', textTransform: 'uppercase' }}
            >
              Concept Rendering — 2030
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.25 }}
            className="flex flex-col justify-center px-12 py-24 order-1 lg:order-2"
            style={{ backgroundColor: C.charcoal }}
          >
            <div className="arc-sans mb-8" style={{ fontSize: '10px', color: C.red, letterSpacing: '0.4em', textTransform: 'uppercase' }}>
              Vision 2030
            </div>
            <h2
              className="arc-serif"
              style={{ fontSize: 'clamp(36px, 4.5vw, 64px)', color: C.cream, lineHeight: 1.1, fontStyle: 'italic', fontWeight: 300 }}
            >
              The Next<br />Chapter Begins<br />
              <span style={{ color: C.red }}>Beyond These Walls.</span>
            </h2>
            <div style={{ width: '48px', height: '1px', backgroundColor: 'rgba(245,241,232,0.3)', margin: '32px 0' }} />
            <p className="arc-sans mb-6" style={{ fontSize: '13px', color: C.cream, opacity: 0.6, lineHeight: '1.9', maxWidth: '440px' }}>
              RedCherry's Vision 2030 charts a bold course: a multi-campus medical ecosystem spanning three cities, a dedicated research & genomics institute, an international medical tourism centre, and a 500-bed tertiary care flagship ranked among Asia's top 50 hospitals.
            </p>

            {/* Vision milestones */}
            {[
              { year: '2026', label: 'Phase I — Research Wing & Genomics Lab' },
              { year: '2027', label: 'Phase II — Medical Tourism & Wellness Campus' },
              { year: '2029', label: 'Phase III — Satellite Hospitals (3 Cities)' },
              { year: '2030', label: 'Phase IV — Asia Top 50 Hospital Ranking' },
            ].map((v, i) => (
              <div
                key={i}
                className="flex items-center gap-5 py-4"
                style={{ borderBottom: '1px solid rgba(245,241,232,0.1)' }}
              >
                <div className="arc-sans" style={{ fontSize: '9px', color: C.red, letterSpacing: '0.3em', minWidth: '40px' }}>{v.year}</div>
                <div style={{ width: '1px', height: '20px', backgroundColor: 'rgba(245,241,232,0.2)' }} />
                <div className="arc-sans" style={{ fontSize: '11px', color: C.cream, opacity: 0.7, letterSpacing: '0.08em' }}>{v.label}</div>
              </div>
            ))}

            <Link
              to="/appointments"
              className="arc-sans mt-10 inline-flex items-center gap-3"
              style={{
                fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase',
                color: C.cream, border: `1px solid rgba(245,241,232,0.3)`,
                padding: '13px 24px', width: 'fit-content',
                transition: 'all 0.5s ease', textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = C.cream;
                (e.currentTarget as HTMLElement).style.color = C.black;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLElement).style.color = C.cream;
              }}
            >
              Join Our Journey <ArrowUpRight size={12} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          ARCHIVE FOOTER (minimal, luxury style)
      ══════════════════════════════════════════════════════════════ */}
      <footer
        style={{
          backgroundColor: C.black,
          borderTop: `1px solid rgba(245,241,232,0.1)`,
          padding: '64px 48px 48px',
        }}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-6">
            <div>
              <div className="arc-serif" style={{ fontSize: '22px', color: C.cream, letterSpacing: '0.05em' }}>REDCHERRY</div>
              <div className="arc-sans" style={{ fontSize: '8px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase', marginTop: '4px' }}>HOSPITAL — ARCHIVE</div>
            </div>
            <div style={{ width: '1px', height: '40px', backgroundColor: 'rgba(245,241,232,0.2)' }} />
            <p className="arc-sans" style={{ fontSize: '11px', color: C.cream, opacity: 0.4, lineHeight: '1.8', maxWidth: '200px' }}>
              A chronicle of purpose. Est. 2003.
            </p>
          </div>

          {/* Col 2 — History */}
          <div>
            <div className="arc-sans mb-6" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase' }}>The Journey</div>
            <div className="flex flex-col gap-3">
              {['2003 — The Founding', '2009 — Hospital Status', '2015 — ICU & Surgery', '2018 — JCI Certified', '2024 — The Flagship'].map((item) => (
                <div key={item} className="arc-sans" style={{ fontSize: '12px', color: C.cream, opacity: 0.55, letterSpacing: '0.05em' }}>{item}</div>
              ))}
            </div>
          </div>

          {/* Col 3 — Links */}
          <div>
            <div className="arc-sans mb-6" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase' }}>Explore</div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Collection', to: '/collection' },
                { label: 'Identity', to: '/identity' },
                { label: 'Services', to: '/services' },
                { label: 'Appointments', to: '/appointments' },
                { label: 'Emergency', to: '/emergency' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="arc-sans"
                  style={{ fontSize: '12px', color: C.cream, opacity: 0.55, letterSpacing: '0.05em', textDecoration: 'none', transition: 'opacity 0.3s' }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '1')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '0.55')}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <div className="arc-sans mb-6" style={{ fontSize: '9px', color: C.cream, opacity: 0.4, letterSpacing: '0.4em', textTransform: 'uppercase' }}>Contact</div>
            <div className="flex flex-col gap-3">
              {['Emergency: 911-RC-MED', 'Ambulance: 911-RC-AMB', 'Appointments: 911-RC-APT', 'info@redcherry.med'].map((c) => (
                <div key={c} className="arc-sans" style={{ fontSize: '12px', color: C.cream, opacity: 0.55 }}>{c}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div
          className="max-w-[1400px] mx-auto mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid rgba(245,241,232,0.08)' }}
        >
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.3, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            © 2026 REDCHERRY HOSPITAL. ALL RIGHTS RESERVED.
          </div>
          <div className="arc-sans" style={{ fontSize: '9px', color: C.cream, opacity: 0.3, letterSpacing: '0.3em', textTransform: 'uppercase' }}>
            EST. 2003 — V4.0.0 / REDCHERRY_OS / ARCHIVE
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Archive;
