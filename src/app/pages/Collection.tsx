import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ArrowUpRight, X } from 'lucide-react';
import Footer from '../components/Footer';
import DividerRibbon from '../components/DividerRibbon';

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────────────── */

interface GalleryImage {
  src: string;
  caption: string;
  tag: string;
}

interface SubSection {
  id: string;
  label: string;
  images: GalleryImage[];
}

interface GallerySection {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  subsections: SubSection[];
}

const gallerySections: GallerySection[] = [
  {
    id: 'exterior',
    index: '01',
    title: 'EXTERIOR',
    subtitle: 'The face of RedCherry — architectural excellence meets healing environment.',
    accentColor: '#31EF07',
    bgColor: '#1B0E0D',
    textColor: '#E3E2DE',
    subsections: [
      {
        id: 'ext-main',
        label: 'Main Building',
        images: [
          { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop', caption: 'Main Hospital Entrance', tag: 'ARCHITECTURE' },
          { src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop', caption: 'Hospital Facade — South Block', tag: 'EXTERIOR' },
          { src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop', caption: 'Main Reception Portico', tag: 'DESIGN' },
          { src: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?q=80&w=1200&auto=format&fit=crop', caption: 'North Wing & Helipad Deck', tag: 'LOGISTICS' },
        ],
      },
      {
        id: 'ext-garden',
        label: 'Garden & Grounds',
        images: [
          { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop', caption: 'Healing Garden — East Wing', tag: 'HEALING GARDEN' },
          { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop', caption: 'Patient Recovery Walking Trail', tag: 'RECOVERY' },
          { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1200&auto=format&fit=crop', caption: 'Sunrise Garden Path', tag: 'WELLNESS GARDEN' },
          { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop', caption: 'Rooftop Green Terrace', tag: 'ROOFTOP' },
        ],
      },
      {
        id: 'ext-access',
        label: 'Emergency Access',
        images: [
          { src: 'https://images.unsplash.com/photo-1590435889753-2e452a26569e?q=80&w=1200&auto=format&fit=crop', caption: 'Ambulance Bay — Active 24/7', tag: 'AMBULANCE' },
          { src: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=1200&auto=format&fit=crop', caption: 'Emergency Drop-Off Zone', tag: 'EMERGENCY' },
          { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop', caption: 'Multi-Level Visitor Parking', tag: 'PARKING' },
          { src: 'https://images.unsplash.com/photo-1573461160327-f05d657e69ac?q=80&w=1200&auto=format&fit=crop', caption: 'EV Charging Hub', tag: 'SUSTAINABILITY' },
        ],
      },
    ],
  },
  {
    id: 'interior',
    index: '02',
    title: 'INTERIOR',
    subtitle: 'Spaces designed for care, precision, and human dignity.',
    accentColor: '#C72A09',
    bgColor: '#E3E2DE',
    textColor: '#1B0E0D',
    subsections: [
      {
        id: 'int-icu',
        label: 'ICU',
        images: [
          { src: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1200&auto=format&fit=crop', caption: 'ICU Central Monitoring Station', tag: 'CRITICAL CARE' },
          { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200&auto=format&fit=crop', caption: 'Vital Signs Monitoring Bay', tag: 'ICU' },
          { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop', caption: 'Specialist Physician Round', tag: 'PATIENT CARE' },
          { src: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=1200&auto=format&fit=crop', caption: 'Negative Pressure Isolation Room', tag: 'CLINICAL' },
        ],
      },
      {
        id: 'int-emergency',
        label: 'Emergency Ward',
        images: [
          { src: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop', caption: 'Trauma Bay — Rapid Response', tag: 'TRAUMA' },
          { src: 'https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?q=80&w=1200&auto=format&fit=crop', caption: 'Triage Assessment Zone', tag: 'EMERGENCY' },
          { src: 'https://images.unsplash.com/photo-1551076805-e18690c5e561?q=80&w=1200&auto=format&fit=crop', caption: 'Resuscitation Bay', tag: 'CRITICAL' },
          { src: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=1200&auto=format&fit=crop', caption: 'Rapid Care Observation', tag: 'MONITORING' },
          { src: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?q=80&w=1200&auto=format&fit=crop', caption: 'Emergency Corridor — Level 1', tag: 'OPERATIONS' },
        ],
      },
      {
        id: 'int-surgery',
        label: 'Operating Theatres',
        images: [
          { src: 'https://images.unsplash.com/photo-1579154204601-01588f18a715?q=80&w=1200&auto=format&fit=crop', caption: 'OR Suite 01 — Robotic Assisted', tag: 'SURGERY' },
          { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1200&auto=format&fit=crop', caption: 'Anaesthesia Workstation', tag: 'ANAESTHESIA' },
          { src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?q=80&w=1200&auto=format&fit=crop', caption: 'Post-Op Recovery Room', tag: 'RECOVERY' },
          { src: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop', caption: 'Surgical Instrument Sterilisation', tag: 'STERILE' },
        ],
      },
      {
        id: 'int-wards',
        label: 'Patient Wards',
        images: [
          { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop', caption: 'Private Patient Recovery Suite', tag: 'PRIVATE WARD' },
          { src: 'https://images.unsplash.com/photo-1519494140681-8b17d830a3e9?q=80&w=1200&auto=format&fit=crop', caption: 'General Observation Ward', tag: 'GENERAL WARD' },
          { src: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=1200&auto=format&fit=crop', caption: 'Pediatric Ward — Comfort Zone', tag: 'PEDIATRICS' },
          { src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200&auto=format&fit=crop', caption: 'Maternity & Newborn Care Suite', tag: 'MATERNITY' },
        ],
      },
    ],
  },
  {
    id: 'infrastructure',
    index: '03',
    title: 'INFRASTRUCTURE',
    subtitle: 'The backbone of advanced healthcare — built for resilience and precision.',
    accentColor: '#31EF07',
    bgColor: '#1B0E0D',
    textColor: '#E3E2DE',
    subsections: [
      {
        id: 'inf-lab',
        label: 'Laboratory',
        images: [
          { src: 'https://images.unsplash.com/photo-1579154204601-01588f18a715?q=80&w=1200&auto=format&fit=crop', caption: 'High-Throughput Diagnostics Lab', tag: 'DIAGNOSTICS' },
          { src: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=1200&auto=format&fit=crop', caption: 'Automated Sample Processing Unit', tag: 'AUTOMATION' },
          { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1200&auto=format&fit=crop', caption: 'Haematology Analysis Suite', tag: 'PATHOLOGY' },
          { src: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop', caption: 'Blood Bank Refrigeration Vault', tag: 'BLOOD BANK' },
        ],
      },
      {
        id: 'inf-radiology',
        label: 'Radiology & Imaging',
        images: [
          { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1200&auto=format&fit=crop', caption: 'MRI Suite — Closed-Bore 3 Tesla', tag: 'MRI' },
          { src: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1200&auto=format&fit=crop', caption: 'CT Scan & Contrast Suite', tag: 'CT IMAGING' },
          { src: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?q=80&w=1200&auto=format&fit=crop', caption: 'Digital X-Ray Station', tag: 'RADIOLOGY' },
          { src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop', caption: 'Ultrasound Diagnostic Bay', tag: 'ULTRASOUND' },
        ],
      },
      {
        id: 'inf-pharmacy',
        label: 'Pharmacy',
        images: [
          { src: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1200&auto=format&fit=crop', caption: 'Central Pharmacy Dispensary', tag: 'PHARMACY' },
          { src: 'https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=1200&auto=format&fit=crop', caption: 'Automated Drug Cabinet System', tag: 'AUTOMATION' },
          { src: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=1200&auto=format&fit=crop', caption: 'Cold Chain Storage Facility', tag: 'COLD CHAIN' },
        ],
      },
      {
        id: 'inf-tech',
        label: 'Technology Hub',
        images: [
          { src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop', caption: 'Hospital Data Centre — TIER III', tag: 'DATA' },
          { src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop', caption: 'AI Diagnostic Processing Unit', tag: 'AI / ML' },
          { src: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1200&auto=format&fit=crop', caption: 'Operations Command Centre', tag: 'OPERATIONS' },
          { src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop', caption: 'Real-Time Patient Monitoring Hub', tag: 'MONITORING' },
        ],
      },
    ],
  },
  {
    id: 'nature',
    index: '04',
    title: 'NATURE',
    subtitle: 'Biophilic design — where healing environments meet the natural world.',
    accentColor: '#31EF07',
    bgColor: '#060010',
    textColor: '#E3E2DE',
    subsections: [
      {
        id: 'nat-green',
        label: 'Green Spaces',
        images: [
          { src: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?q=80&w=1200&auto=format&fit=crop', caption: 'Forest Therapy Walkway', tag: 'BIOPHILIC' },
          { src: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=1200&auto=format&fit=crop', caption: 'Dawn Light Courtyard', tag: 'LIGHT THERAPY' },
          { src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop', caption: 'Wildflower Meadow — South', tag: 'RESTORATION' },
          { src: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1200&auto=format&fit=crop', caption: 'Seasonal Garden Terrace', tag: 'WELLNESS' },
        ],
      },
      {
        id: 'nat-water',
        label: 'Water Features',
        images: [
          { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?q=80&w=1200&auto=format&fit=crop', caption: 'Reflection Pool — Main Lobby', tag: 'SERENITY' },
          { src: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1200&auto=format&fit=crop', caption: 'Waterfall Atrium Feature', tag: 'ATRIUM' },
          { src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?q=80&w=1200&auto=format&fit=crop', caption: 'Koi Pond — Recovery Garden', tag: 'WATER' },
        ],
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   LIGHTBOX
───────────────────────────────────────────────────────────────────────────── */
interface LightboxProps {
  img: GalleryImage;
  section: GallerySection;
  onClose: () => void;
}

function Lightbox({ img, section, onClose }: LightboxProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white/60 hover:text-white transition-colors flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
          aria-label="Close lightbox"
        >
          <X size={16} /> Close
        </button>
        <img
          src={img.src}
          alt={img.caption}
          className="w-full max-h-[78vh] object-cover"
        />
        <div className="mt-4 flex items-center justify-between">
          <p className="font-clash text-2xl font-bold uppercase" style={{ color: section.accentColor }}>
            {img.caption}
          </p>
          <span
            className="font-mono text-xs px-3 py-1 border"
            style={{ borderColor: section.accentColor, color: section.accentColor }}
          >
            {img.tag}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   HORIZONTAL SCROLL SECTION
   FIX: No re-mount on accordion changes. GSAP context stored in ref and
   properly cleaned up. No overflow-hidden on container. No whileInView inside pin.
───────────────────────────────────────────────────────────────────────────── */
interface HorizontalScrollSectionProps {
  section: GallerySection;
}

function HorizontalScrollSection({ section }: HorizontalScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ctxRef = useRef<gsap.Context | null>(null);
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  // All images flattened — never changes, no re-mount storms
  const allImages = section.subsections.flatMap((sub) =>
    sub.images.map((img) => ({ ...img, subsectionLabel: sub.label }))
  );

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    // FIX: Store ctx ref outside setTimeout so cleanup can always reach it
    let timerId: ReturnType<typeof setTimeout>;

    const init = () => {
      // Kill any previous instance cleanly
      ctxRef.current?.revert();
      ctxRef.current = null;

      const totalWidth = track.scrollWidth;
      const viewportWidth = window.innerWidth;
      const scrollDistance = totalWidth - viewportWidth;

      if (scrollDistance <= 0) return;

      // FIX: Create context scoped to the container, store in ref
      ctxRef.current = gsap.context(() => {
        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            // FIX: Use function so it recalculates on refresh
            end: () => `+=${track.scrollWidth - window.innerWidth}`,
            scrub: 0.9,          // Tighter scrub = less lag feel
            pin: true,
            pinSpacing: true,    // Ensures the spacer fills the gap correctly
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, container);
    };

    // Small delay so React paint + DOM layout is fully committed
    timerId = setTimeout(init, 150);

    // FIX: Cleanup ALWAYS reverts the GSAP context, whether timer fired or not
    return () => {
      clearTimeout(timerId);
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
  }, []); // Empty deps: never re-runs. Only mounts/unmounts with the component.

  return (
    <>
      <AnimatePresence>
        {lightboxImg && (
          <Lightbox img={lightboxImg} section={section} onClose={() => setLightboxImg(null)} />
        )}
      </AnimatePresence>

      {/* FIX: No overflow-hidden here — it breaks GSAP pin spacer layout */}
      <div
        ref={containerRef}
        className="relative w-full"
        style={{ backgroundColor: section.bgColor }}
      >
        {/* Pinned hint */}
        <div
          className="absolute top-8 left-8 z-20 font-mono text-[10px] uppercase tracking-widest pointer-events-none select-none"
          style={{ color: section.accentColor, opacity: 0.5 }}
        >
          [{section.index}] {section.title} — SCROLL TO EXPLORE →
        </div>

        {/* FIX: Horizontal track — will-change-transform for GPU compositing */}
        <div
          ref={trackRef}
          className="flex items-stretch gap-0 h-screen"
          style={{
            willChange: 'transform',
            paddingLeft: '6vw',
            paddingRight: '6vw',
          }}
        >
          {/* Title card */}
          <div
            className="flex-shrink-0 flex flex-col justify-center pr-14"
            style={{ width: '340px', minWidth: '340px' }}
          >
            <div
              className="font-mono text-[10px] uppercase tracking-widest mb-3 opacity-40"
              style={{ color: section.textColor }}
            >
              {section.index} / GALLERY
            </div>
            <h2
              className="font-clash text-7xl font-bold uppercase leading-none tracking-[-0.04em] mb-5"
              style={{ color: section.textColor }}
            >
              {section.title}
            </h2>
            <p
              className="font-mono text-sm leading-relaxed opacity-50 max-w-[240px]"
              style={{ color: section.textColor }}
            >
              {section.subtitle}
            </p>
            <div className="mt-8 w-12 h-[2px]" style={{ backgroundColor: section.accentColor }} />
            <div
              className="mt-3 font-mono text-xs uppercase tracking-widest"
              style={{ color: section.accentColor }}
            >
              {allImages.length} Photos
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="flex-shrink-0 w-[1px] self-stretch my-12 mr-14"
            style={{ backgroundColor: `${section.textColor}15` }}
          />

          {/* Image cards */}
          {allImages.map((img, idx) => {
            // Alternate tall / medium to create rhythm
            const isTall = idx % 3 === 0;
            const cardW = isTall ? 500 : 360;
            const cardH = isTall ? '82vh' : '65vh';

            return (
              // FIX: Use plain div, NOT motion.div with whileInView — IntersectionObserver
              // breaks inside GSAP pinned containers causing flicker
              <div
                key={`${section.id}-img-${idx}`}
                onClick={() => setLightboxImg(img)}
                className="flex-shrink-0 relative group cursor-pointer self-center mr-5"
                style={{
                  width: `${cardW}px`,
                  height: cardH,
                  // Subtle top border accent
                  outline: `1px solid ${section.accentColor}18`,
                  outlineOffset: '-1px',
                }}
              >
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover grayscale contrast-[1.08] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  loading="lazy"
                  decoding="async"
                />

                {/* Gradient overlay — always present so text is readable */}
                <div
                  className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-50"
                  style={{
                    background: `linear-gradient(to top, ${section.bgColor}F0 0%, ${section.bgColor}60 45%, transparent 100%)`,
                    opacity: 0.82,
                  }}
                />

                {/* Tag — appears on hover */}
                <div
                  className="absolute top-4 left-4 font-mono text-[10px] font-bold uppercase px-2 py-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: section.accentColor, color: section.bgColor }}
                >
                  {img.tag}
                </div>

                {/* Index */}
                <div
                  className="absolute top-4 right-4 font-mono text-[10px] opacity-25"
                  style={{ color: section.textColor }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div
                    className="font-mono text-[9px] uppercase tracking-widest opacity-55 mb-1"
                    style={{ color: section.accentColor }}
                  >
                    {img.subsectionLabel}
                  </div>
                  <p
                    className="font-clash text-lg font-bold uppercase leading-tight"
                    style={{ color: section.textColor }}
                  >
                    {img.caption}
                  </p>
                </div>

                {/* Expand arrow */}
                <div
                  className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-1"
                >
                  <ArrowUpRight size={18} style={{ color: section.accentColor }} />
                </div>
              </div>
            );
          })}

          {/* End padding */}
          <div className="flex-shrink-0 w-[6vw]" />
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SECTION WRAPPER — Accordion header above the pinned gallery
   FIX: ScrollTrigger.refresh() called after accordion animation ends
        so GSAP recalculates all pin start positions.
───────────────────────────────────────────────────────────────────────────── */
interface SectionWrapperProps {
  section: GallerySection;
}

function SectionWrapper({ section }: SectionWrapperProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleAccordion = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  // FIX: After accordion animation completes, refresh all ScrollTriggers
  // so pin start positions are recalculated from new DOM heights
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 480); // Wait slightly longer than the accordion animation (450ms)
    return () => clearTimeout(timer);
  }, [expanded]);

  return (
    <div id={section.id}>
      {/* ── Accordion header ── */}
      <div style={{ backgroundColor: section.bgColor, color: section.textColor }}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12 border-b" style={{ borderColor: `${section.textColor}15` }}>
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div
                className="font-mono text-[10px] uppercase tracking-widest opacity-35 mb-2"
                style={{ color: section.textColor }}
              >
                [{section.index}] COLLECTION
              </div>
              <h2
                className="font-clash text-6xl md:text-8xl font-bold uppercase tracking-[-0.04em] leading-none"
                style={{ color: section.textColor }}
              >
                {section.title}
              </h2>
            </div>
            <p className="font-mono text-sm leading-relaxed max-w-sm opacity-50" style={{ color: section.textColor }}>
              {section.subtitle}
            </p>
          </div>

          {/* Subsection list */}
          <div className="flex flex-col" style={{ borderTop: `1px solid ${section.textColor}12` }}>
            {section.subsections.map((sub, subIdx) => (
              <div key={sub.id} style={{ borderBottom: `1px solid ${section.textColor}12` }}>
                <button
                  onClick={() => handleAccordion(sub.id)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                  aria-expanded={expanded === sub.id}
                >
                  <div className="flex items-center gap-5">
                    <span
                      className="font-mono text-xs tabular-nums opacity-25"
                      style={{ color: section.textColor }}
                    >
                      {String(subIdx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="font-clash text-2xl md:text-3xl font-bold uppercase tracking-tight transition-colors duration-200"
                      style={{ color: expanded === sub.id ? section.accentColor : section.textColor }}
                    >
                      {sub.label}
                    </span>
                    <span
                      className="hidden md:inline font-mono text-[10px] uppercase tracking-widest opacity-35 ml-2"
                      style={{ color: section.textColor }}
                    >
                      {sub.images.length} Photos
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: expanded === sub.id ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown
                      size={18}
                      style={{ color: expanded === sub.id ? section.accentColor : section.textColor, opacity: 0.5 }}
                    />
                  </motion.span>
                </button>

                {/* Expandable thumbnail strip */}
                <AnimatePresence initial={false}>
                  {expanded === sub.id && (
                    <motion.div
                      key="accordion-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="pb-7 pt-1">
                        {/* Thumbnail strip */}
                        <div className="flex gap-3 pb-2" style={{ overflowX: 'auto' }}>
                          {sub.images.map((img, i) => (
                            <div
                              key={i}
                              className="flex-shrink-0 relative overflow-hidden group cursor-pointer"
                              style={{ width: '150px', height: '96px' }}
                            >
                              <img
                                src={img.src}
                                alt={img.caption}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-400"
                              />
                              <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                                style={{ backgroundColor: section.bgColor }}
                              />
                              <div
                                className="absolute bottom-1 left-2 font-mono text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ color: section.accentColor }}
                              >
                                {img.tag}
                              </div>
                            </div>
                          ))}
                        </div>
                        <p
                          className="font-mono text-[10px] uppercase tracking-widest mt-4 opacity-35"
                          style={{ color: section.textColor }}
                        >
                          ↓ Gallery below — scroll to explore horizontally
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Horizontal gallery — stable, never re-mounts on accordion change ── */}
      <HorizontalScrollSection section={section} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   COLLECTION PAGE
───────────────────────────────────────────────────────────────────────────── */
const Collection = () => {
  const totalPhotos = gallerySections.reduce(
    (acc, s) => acc + s.subsections.reduce((a, sub) => a + sub.images.length, 0),
    0
  );

  return (
    <div className="w-full" style={{ backgroundColor: '#1B0E0D' }}>
      {/* ── HERO ── */}
      <section className="relative h-[72vh] w-full bg-[#1B0E0D] overflow-hidden flex flex-col justify-end p-6 md:p-12 text-[#E3E2DE]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
            alt="Hospital Collection Hero"
            className="w-full h-full object-cover grayscale contrast-125 opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B0E0D] via-[#1B0E0D]/55 to-transparent" />
        </div>

        <div className="absolute top-0 left-16 w-px h-full bg-[#E3E2DE]/8" />
        <div className="absolute top-0 right-16 w-px h-full bg-[#E3E2DE]/8" />

        <div className="absolute top-28 right-6 md:right-12 font-mono text-[10px] uppercase tracking-widest text-[#31EF07] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#31EF07] animate-pulse inline-block" />
          GALLERY LIVE
        </div>

        <div className="relative z-10 max-w-[1800px] mx-auto w-full">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-mono text-[10px] uppercase tracking-widest text-[#E3E2DE]/40 mb-5"
          >
            REDCHERRY HOSPITAL / FACILITY COLLECTION
          </motion.p>

          <h1 className="font-clash font-bold uppercase leading-[0.82] tracking-[-0.05em] overflow-hidden">
            <motion.span
              initial={{ y: 110, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[12vw] text-[#E3E2DE]"
            >
              OUR
            </motion.span>
            <motion.span
              initial={{ y: 110, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="block text-[12vw] text-[#C72A09]"
            >
              SPACES
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-8 flex flex-wrap gap-6 items-center border-t pt-6"
            style={{ borderColor: '#E3E2DE18' }}
          >
            {gallerySections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="font-mono text-[10px] uppercase tracking-widest text-[#E3E2DE]/40 hover:text-[#31EF07] transition-colors"
              >
                [{s.index}] {s.title}
              </a>
            ))}
            <div className="ml-auto font-mono text-[10px] uppercase tracking-widest text-[#E3E2DE]/25">
              {totalPhotos} Photos Total
            </div>
          </motion.div>
        </div>
      </section>

      <DividerRibbon text="EXTERIOR • INTERIOR • INFRASTRUCTURE • AMENITIES • GALLERY • COLLECTION • FACILITY" />

      {/* ── Gallery Sections ── */}
      {gallerySections.map((section) => (
        <SectionWrapper key={section.id} section={section} />
      ))}

      <DividerRibbon text="REDCHERRY HOSPITAL • FACILITY COLLECTION • ARCHITECTURAL EXCELLENCE" />

      <Footer />
    </div>
  );
};

export default Collection;
