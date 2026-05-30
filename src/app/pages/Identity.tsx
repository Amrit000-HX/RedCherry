import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, X, Mail, Phone, Award, Stethoscope, GraduationCap, Star, ChevronRight } from 'lucide-react';
import DividerRibbon from '../components/DividerRibbon';
import Footer from '../components/Footer';

/* ─────────────────────────────────────────────────────────────
   DATA — Leadership & Senior Doctors
───────────────────────────────────────────────────────────── */
interface Person {
  id: string;
  role: string;
  roleCode: string;
  name: string;
  title: string;
  department: string;
  image: string;
  bio: string;
  specialization: string;
  education: string[];
  achievements: string[];
  experience: string;
  email: string;
  phone: string;
  cardBg: string;
  accentColor: string;
}

const leadership: Person[] = [
  {
    id: 'president',
    role: 'President & Chairman',
    roleCode: 'EXEC-001',
    name: 'Dr. Harrington Vale',
    title: 'MD, PhD, FACS',
    department: 'Executive Board',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Vale has led RedCherry Hospital since its founding in 2018, transforming it into a nationally recognized centre of clinical excellence. His vision of merging AI-powered diagnostics with compassionate care has defined our institutional identity.',
    specialization: 'Cardiovascular Surgery & Hospital Administration',
    education: [
      'MBBS — Harvard Medical School, 2001',
      'PhD Cardiovascular Research — Johns Hopkins, 2005',
      'Fellowship, American College of Surgeons — 2007',
    ],
    achievements: [
      'Joint Commission Gold Seal of Approval — 2022',
      'Healthcare Innovator of the Year — 2023',
      'Forbes Healthcare Leadership Award — 2024',
      'ISO 27001 Implementation Lead',
    ],
    experience: '24 Years',
    email: 'president@redcherry.med',
    phone: '911-RC-0001',
    cardBg: '#1B0E0D',
    accentColor: '#C72A09',
  },
  {
    id: 'trusty',
    role: 'Chief Trustee',
    roleCode: 'EXEC-002',
    name: 'Ms. Elara Montague',
    title: 'MBA, LLB, FACHE',
    department: 'Board of Trustees',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    bio: 'Ms. Montague oversees the governance, ethics, and long-term strategic direction of RedCherry Hospital. With a dual background in law and healthcare administration, she ensures the institution operates with the highest standards of integrity and patient advocacy.',
    specialization: 'Healthcare Governance & Ethics Compliance',
    education: [
      'LLB — Yale Law School, 2003',
      'MBA Healthcare Management — Wharton, 2006',
      'FACHE Certification — 2009',
    ],
    achievements: [
      'National Healthcare Ethics Board Member',
      'Healthcare Compliance Leader — 2021',
      'Women in Healthcare Leadership Award — 2023',
      'RedCherry Institutional Charter Author',
    ],
    experience: '20 Years',
    email: 'trustee@redcherry.med',
    phone: '911-RC-0002',
    cardBg: '#060010',
    accentColor: '#31EF07',
  },
  {
    id: 'vice-president',
    role: 'Vice President, Medical Affairs',
    roleCode: 'EXEC-003',
    name: 'Dr. Cyrus Ashford',
    title: 'MD, MPH, FACP',
    department: 'Medical Directorate',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Ashford coordinates clinical operations, physician performance, and quality improvement initiatives across all RedCherry departments. His dual expertise in internal medicine and public health allows him to bridge individual patient care with systemic healthcare strategy.',
    specialization: 'Internal Medicine & Public Health Strategy',
    education: [
      'MD — Stanford School of Medicine, 2004',
      'MPH — Columbia Mailman School of Public Health, 2007',
      'Board Certified Internal Medicine — 2008',
    ],
    achievements: [
      'Physician Quality Star Award — 2020',
      'RedCherry Zero-Infection Initiative Leader',
      'National Quality Forum Panelist — 2022',
      'Clinical Excellence Award — 2024',
    ],
    experience: '18 Years',
    email: 'vp.medical@redcherry.med',
    phone: '911-RC-0003',
    cardBg: '#1B0E0D',
    accentColor: '#C72A09',
  },
];

const seniorDoctors: Person[] = [
  {
    id: 'cardiology-head',
    role: 'Head of Cardiology',
    roleCode: 'DEPT-CARD-001',
    name: 'Dr. Priya Nair',
    title: 'MD, DM Cardiology, FACC',
    department: 'Cardiology',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Nair is a pioneering interventional cardiologist whose catheter ablation techniques have become the regional gold standard. She leads a team of 12 cardiologists and has performed over 3,000 complex cardiac procedures with exceptional outcomes.',
    specialization: 'Interventional Cardiology & Electrophysiology',
    education: [
      'MBBS — AIIMS New Delhi, 2006',
      'DM Cardiology — PGI Chandigarh, 2010',
      'FACC — American College of Cardiology, 2013',
    ],
    achievements: [
      '3,000+ Cardiac Procedures Performed',
      'Best Cardiologist — City Health Awards 2023',
      'Published 28 Peer-Reviewed Papers',
      'RedCherry Cardiac Cath Lab Founder',
    ],
    experience: '16 Years',
    email: 'cardiology@redcherry.med',
    phone: '911-RC-1001',
    cardBg: '#C72A09',
    accentColor: '#E3E2DE',
  },
  {
    id: 'neurology-head',
    role: 'Chief of Neurology',
    roleCode: 'DEPT-NEUR-002',
    name: 'Dr. Marcus Levine',
    title: 'MD, PhD Neuroscience',
    department: 'Neurology & Neurosurgery',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Levine leads the Neurology department with a specialization in stroke intervention and neuro-critical care. His AI-integrated stroke protocol has reduced patient door-to-needle time by 62%, setting a national benchmark.',
    specialization: 'Stroke Medicine & Neuro-Critical Care',
    education: [
      'MD — Columbia University, 2005',
      'PhD Neuroscience — MIT, 2009',
      'Fellowship Neurological Surgery — UCSF, 2011',
    ],
    achievements: [
      '62% Stroke Response Time Reduction',
      'AI Stroke Protocol — National Recognition',
      'Neuroscience Research Grant — $2.4M',
      'Top Neurologist — National Health Rankings 2024',
    ],
    experience: '17 Years',
    email: 'neurology@redcherry.med',
    phone: '911-RC-1002',
    cardBg: '#1B0E0D',
    accentColor: '#31EF07',
  },
  {
    id: 'surgery-head',
    role: 'Chief Surgical Officer',
    roleCode: 'DEPT-SUR-003',
    name: 'Dr. Amara Osei',
    title: 'MD, FRCS, FACS',
    department: 'General & Trauma Surgery',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Osei oversees all surgical suites at RedCherry, including trauma, laparoscopic, and robotic surgery divisions. Her expertise in damage-control surgery has been critical in establishing our Level-I Trauma designation.',
    specialization: 'Trauma Surgery & Minimally Invasive Techniques',
    education: [
      'MBBS — University of Ghana, 2003',
      'FRCS — Royal College of Surgeons, Edinburgh, 2009',
      'FACS — American College of Surgeons, 2012',
    ],
    achievements: [
      'Level-I Trauma Centre Designation Lead',
      '5,000+ Surgical Procedures Performed',
      'Robotic Surgery Program Founder',
      'Surgical Safety Champion Award — 2023',
    ],
    experience: '21 Years',
    email: 'surgery@redcherry.med',
    phone: '911-RC-1003',
    cardBg: '#61220F',
    accentColor: '#E3E2DE',
  },
  {
    id: 'emergency-head',
    role: 'Director of Emergency Medicine',
    roleCode: 'DEPT-EM-004',
    name: 'Dr. Rajan Mehta',
    title: 'MD, FCEM, MBA',
    department: 'Emergency & Trauma',
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?q=80&w=800&auto=format&fit=crop',
    bio: 'Dr. Mehta built the RedCherry Emergency Department from the ground up, creating one of the most efficient triage-to-treatment pipelines in the region. He is the architect of the REDCHERRY_OS emergency response protocol used across our network.',
    specialization: 'Emergency Medicine & Mass Casualty Management',
    education: [
      'MBBS — King\'s College London, 2007',
      'FCEM — Royal College of Emergency Medicine, 2012',
      'MBA Healthcare Systems — LSE, 2015',
    ],
    achievements: [
      'RedCherry Emergency Protocol Author',
      '<5 Min Average Triage Time Record',
      'Mass Casualty Drill National Trainer',
      'Emergency Director of the Year — 2024',
    ],
    experience: '15 Years',
    email: 'emergency@redcherry.med',
    phone: '911-RC-1004',
    cardBg: '#1B0E0D',
    accentColor: '#C72A09',
  },
];

/* ─────────────────────────────────────────────────────────────
   EXPANDED MODAL — full profile overlay
───────────────────────────────────────────────────────────── */
function ProfileModal({ person, onClose }: { person: Person; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#1B0E0D]/90 backdrop-blur-sm" />

      {/* Panel */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-background border-2 border-foreground"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header banner */}
        <div
          className="relative h-64 md:h-80 overflow-hidden flex items-end"
          style={{ background: person.cardBg }}
        >
          <img
            src={person.image}
            alt={person.name}
            className="absolute inset-0 w-full h-full object-cover object-top grayscale contrast-125 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 size-10 border-2 border-[#E3E2DE]/30 flex items-center justify-center text-[#E3E2DE] hover:border-[#C72A09] hover:text-[#C72A09] transition-colors"
          >
            <X size={18} />
          </button>

          {/* Role code badge */}
          <div className="absolute top-6 left-6 bg-[#31EF07] text-[#1B0E0D] font-mono text-[10px] font-bold uppercase px-3 py-1">
            {person.roleCode}
          </div>

          {/* Name block */}
          <div className="relative z-10 p-8 md:p-12 w-full">
            <div className="font-mono text-xs uppercase tracking-widest text-[#E3E2DE]/50 mb-2">{person.role}</div>
            <h2 className="font-clash text-4xl md:text-6xl font-bold uppercase leading-none text-[#E3E2DE] tracking-tighter">
              {person.name}
            </h2>
            <div className="font-mono text-sm text-[#E3E2DE]/60 mt-2">{person.title}</div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left — Bio & Specialization */}
          <div className="md:col-span-2 flex flex-col gap-8">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4 pb-2 border-b border-foreground/10">
                [01] Biography
              </div>
              <p className="font-mono text-sm text-foreground/70 leading-relaxed">{person.bio}</p>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4 pb-2 border-b border-foreground/10">
                [02] Specialization
              </div>
              <div className="flex items-center gap-3">
                <Stethoscope size={16} className="text-primary shrink-0" />
                <span className="font-clash text-lg font-bold uppercase">{person.specialization}</span>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4 pb-2 border-b border-foreground/10">
                [03] Key Achievements
              </div>
              <ul className="flex flex-col gap-3">
                {person.achievements.map((ach, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Award size={14} className="text-[#31EF07] mt-0.5 shrink-0" />
                    <span className="font-mono text-sm text-foreground/70">{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Stats & Contact */}
          <div className="flex flex-col gap-8">
            {/* Experience */}
            <div className="border-2 border-foreground p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-2">Experience</div>
              <div className="font-clash text-5xl font-bold text-primary">{person.experience}</div>
              <div className="font-mono text-xs text-foreground/40 mt-1">Clinical Practice</div>
            </div>

            {/* Department */}
            <div className="border-2 border-foreground p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-2">Department</div>
              <div className="font-clash text-xl font-bold uppercase">{person.department}</div>
            </div>

            {/* Education */}
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4 pb-2 border-b border-foreground/10">
                [04] Education
              </div>
              <ul className="flex flex-col gap-3">
                {person.education.map((edu, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <GraduationCap size={14} className="text-foreground/40 mt-0.5 shrink-0" />
                    <span className="font-mono text-xs text-foreground/60 leading-relaxed">{edu}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-1">Contact</div>
              <a href={`mailto:${person.email}`} className="flex items-center gap-3 font-mono text-xs text-foreground/60 hover:text-primary transition-colors group">
                <Mail size={14} className="shrink-0" />
                <span className="group-hover:underline">{person.email}</span>
              </a>
              <a href={`tel:${person.phone}`} className="flex items-center gap-3 font-mono text-xs text-foreground/60 hover:text-primary transition-colors group">
                <Phone size={14} className="shrink-0" />
                <span>{person.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STACKING CARD — single card in the stack
───────────────────────────────────────────────────────────── */
function StackingCard({
  person,
  index,
  total,
  onExpand,
}: {
  person: Person;
  index: number;
  total: number;
  onExpand: (p: Person) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  // Slight scale-down as the card is "pushed away" by the next one
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  // Each card sticks progressively lower from the top (80px nav + 16px per card)
  const stickyTop = 80 + index * 20;

  return (
    <div
      ref={cardRef}
      className="relative"
      style={{ height: '520px', marginBottom: index < total - 1 ? '0' : '0' }}
    >
      <motion.div
        style={{
          scale,
          filter: brightness.get() < 1 ? `brightness(${brightness.get()})` : undefined,
          position: 'sticky',
          top: `${stickyTop}px`,
          zIndex: 10 + index,
          transformOrigin: 'top center',
        }}
        className="w-full h-[520px] border-2 border-foreground overflow-hidden group cursor-pointer"
        onClick={() => onExpand(person)}
      >
        <div className="relative w-full h-full flex flex-col md:flex-row" style={{ background: person.cardBg }}>
          {/* Image panel */}
          <div className="relative w-full md:w-[40%] overflow-hidden shrink-0 h-56 md:h-full">
            <img
              src={person.image}
              alt={person.name}
              className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30 md:bg-gradient-to-r" />
            {/* Role code */}
            <div className="absolute top-4 left-4 bg-[#31EF07] text-[#1B0E0D] font-mono text-[10px] font-bold uppercase px-2 py-1">
              {person.roleCode}
            </div>
          </div>

          {/* Content panel */}
          <div className="flex flex-col justify-between p-8 md:p-12 flex-1">
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-[#E3E2DE]/40 mb-3">{person.role}</div>
              <h3 className="font-clash text-3xl md:text-5xl font-bold uppercase leading-none tracking-tighter text-[#E3E2DE] mb-2">
                {person.name}
              </h3>
              <div className="font-mono text-sm text-[#E3E2DE]/50 mb-6">{person.title}</div>
              <p className="font-mono text-xs text-[#E3E2DE]/60 leading-relaxed max-w-md line-clamp-3">
                {person.bio}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#E3E2DE]/10 pt-6">
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                <span
                  className="font-mono text-[10px] uppercase tracking-widest px-3 py-1"
                  style={{ background: person.accentColor, color: person.cardBg }}
                >
                  {person.department}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 border border-[#E3E2DE]/20 text-[#E3E2DE]/50">
                  {person.experience} Exp.
                </span>
              </div>

              {/* Expand link */}
              <motion.button
                whileHover={{ x: 4 }}
                className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#E3E2DE]/50 hover:text-[#31EF07] transition-colors"
                onClick={(e) => { e.stopPropagation(); onExpand(person); }}
              >
                Full Profile <ArrowUpRight size={14} />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom progress indicator */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E3E2DE]/10">
          <div
            className="h-full"
            style={{ width: `${((index + 1) / total) * 100}%`, background: person.accentColor }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STACKING SECTION — wraps all stacking cards
───────────────────────────────────────────────────────────── */
function StackingSection({
  people,
  onExpand,
}: {
  people: Person[];
  onExpand: (p: Person) => void;
}) {
  return (
    <div className="flex flex-col">
      {people.map((person, i) => (
        <StackingCard
          key={person.id}
          person={person}
          index={i}
          total={people.length}
          onExpand={onExpand}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   IDENTITY PAGE
───────────────────────────────────────────────────────────── */
export default function Identity() {
  const [activeModal, setActiveModal] = useState<Person | null>(null);

  return (
    <div className="min-h-screen w-full bg-background">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] w-full bg-[#1B0E0D] overflow-hidden flex flex-col justify-end p-6 md:p-12 text-[#E3E2DE]">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=2000&auto=format&fit=crop"
            alt="RedCherry Hospital Leadership"
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B0E0D] via-[#1B0E0D]/60 to-transparent" />
        </div>

        {/* Decorative lines */}
        <div className="absolute top-0 left-12 w-[1px] h-full bg-[#E3E2DE]/10" />
        <div className="absolute top-0 right-12 w-[1px] h-full bg-[#E3E2DE]/10" />

        {/* Badge */}
        <div className="absolute top-28 right-6 md:right-12 flex flex-col items-end gap-2 font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2 text-[#31EF07]">
            <div className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
            INSTITUTIONAL IDENTITY
          </div>
          <div className="text-[#E3E2DE]/50">PORTFOLIO / SEASON 04</div>
        </div>

        <div className="relative z-10 max-w-[1800px] mx-auto w-full flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-mono text-xs uppercase tracking-widest text-[#E3E2DE]/40 mb-6">
              [00] REDCHERRY HOSPITAL / IDENTITY
            </div>
            <h1 className="font-clash font-bold uppercase leading-[0.85] tracking-[-0.04em] text-[#E3E2DE]"
              style={{ fontSize: 'clamp(3rem, 10vw, 9rem)' }}
            >
              THE PEOPLE<br />
              <span className="text-[#C72A09]">BEHIND</span><br />
              THE CARE
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-t border-[#E3E2DE]/20 pt-8 gap-8"
          >
            <p className="font-mono text-sm text-[#E3E2DE]/60 max-w-xl leading-relaxed uppercase tracking-wide">
              Meet the visionary leaders, trusted trustees, and world-class clinicians who define RedCherry Hospital's legacy of excellence, integrity, and innovation.
            </p>
            <div className="flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest">
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/40">Leadership</span>
                <span className="text-[#C72A09] font-bold text-2xl font-clash">3</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/40">Senior Doctors</span>
                <span className="text-[#31EF07] font-bold text-2xl font-clash">4</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/40">Avg. Experience</span>
                <span className="text-[#E3E2DE] font-bold text-2xl font-clash">19Y</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────── */}
      <DividerRibbon text="LEADERSHIP • TRUST • EXCELLENCE • INNOVATION • PATIENT FIRST • INTEGRITY" />

      {/* ── EXECUTIVE LEADERSHIP — Stacking Cards ────────────── */}
      <section className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-[1800px] mx-auto">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4">[01] EXECUTIVE LEADERSHIP</div>
              <h2 className="font-clash text-6xl md:text-8xl font-bold uppercase tracking-[-0.03em] leading-none">
                BOARD &<br />
                <span className="text-primary">TRUSTEES</span>
              </h2>
            </div>
            <div className="font-mono text-sm text-foreground/50 max-w-xs uppercase tracking-wide leading-relaxed">
              Scroll through our executive leadership — each profile stacks as you descend.
            </div>
          </motion.div>

          {/* Instruction hint */}
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-foreground/30 mb-8">
            <ChevronRight size={14} />
            Scroll to stack — Click any card to expand full profile
          </div>

          {/* Stacking Cards */}
          <StackingSection people={leadership} onExpand={setActiveModal} />
        </div>
      </section>

      {/* ── DIVIDER ──────────────────────────────────────────── */}
      <DividerRibbon text="CARDIOLOGY • NEUROLOGY • SURGERY • EMERGENCY • ONCOLOGY • PEDIATRICS" />

      {/* ── SENIOR DOCTORS — Stacking Cards ─────────────────── */}
      <section className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-4">[02] SENIOR MEDICAL STAFF</div>
              <h2 className="font-clash text-6xl md:text-8xl font-bold uppercase tracking-[-0.03em] leading-none">
                SENIOR<br />
                <span className="text-[#31EF07]">DOCTORS</span>
              </h2>
            </div>
            <div className="font-mono text-sm text-foreground/50 max-w-xs uppercase tracking-wide leading-relaxed">
              Department heads and specialists who lead clinical excellence at RedCherry.
            </div>
          </motion.div>

          {/* Instruction hint */}
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-foreground/30 mb-8">
            <ChevronRight size={14} />
            Scroll to stack — Click any card to expand full profile
          </div>

          {/* Stacking Cards */}
          <StackingSection people={seniorDoctors} onExpand={setActiveModal} />
        </div>
      </section>

      {/* ── TRUST METRICS STRIP ──────────────────────────────── */}
      <section className="bg-foreground text-background py-16 px-6 md:px-12 border-y-2 border-foreground">
        <div className="max-w-[1800px] mx-auto">
          <div className="font-mono text-xs uppercase tracking-widest text-background/40 mb-10">[03] INSTITUTIONAL TRUST</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x-2 divide-background/10">
            {[
              { label: 'Board Members', value: '7', accent: 'text-[#C72A09]' },
              { label: 'Senior Specialists', value: '47', accent: 'text-[#31EF07]' },
              { label: 'Certifications', value: '12', accent: 'text-[#C72A09]' },
              { label: 'Years of Trust', value: '8+', accent: 'text-[#31EF07]' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-2 px-8 py-6 first:pl-0"
              >
                <Star size={18} className={stat.accent} />
                <div className={`font-clash text-6xl font-bold ${stat.accent}`}>{stat.value}</div>
                <div className="font-mono text-xs uppercase tracking-widest text-background/40">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MANIFESTO QUOTE ──────────────────────────────────── */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-background border-b-2 border-foreground overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.blockquote
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9 }}
            className="font-clash text-3xl md:text-5xl lg:text-7xl font-bold uppercase leading-[0.95] tracking-[-0.03em] text-center"
          >
            "The identity of{' '}
            <span className="text-primary">RedCherry</span>{' '}
            is not in its walls — it is in the{' '}
            <span className="text-muted">people</span>{' '}
            who choose to{' '}
            <span className="text-primary">serve</span>."
          </motion.blockquote>
          <div className="flex justify-center mt-12">
            <div className="font-mono text-xs uppercase tracking-widest text-foreground/40">
              — Dr. Harrington Vale, President & Chairman
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* ── MODAL OVERLAY ────────────────────────────────────── */}
      {activeModal && (
        <ProfileModal person={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
}
