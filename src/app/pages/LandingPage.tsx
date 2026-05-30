import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, Activity, Zap, Heart, Stethoscope, FlaskConical, Pill, Truck, Bed, Brain, Baby } from 'lucide-react';
import { Link } from 'react-router';
import DividerRibbon from '../components/DividerRibbon';
import CardSwap, { Card } from '../components/CardSwap';
import Footer from '../components/Footer';

/* ── Neon Badge ────────────────────────────────────────────── */
const NeonBadge = ({ label }: { label: string }) => (
  <div className="bg-[#31EF07] text-[#1B0E0D] font-mono text-[10px] font-bold uppercase px-3 py-1 leading-none">
    {label}
  </div>
);

/* ── Service Card ────────────────────────────────────────────── */
const ServiceCard = ({
  title, category, description, image, colSpan, badge, to
}: {
  title: string; category: string; description: string;
  image: string; colSpan: string; badge?: string; to: string;
}) => (
  <Link
    to={to}
    className={`group relative flex flex-col border-2 border-foreground bg-background overflow-hidden cursor-pointer ${colSpan}`}
  >
    {badge && (
      <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <NeonBadge label={badge} />
      </div>
    )}
    <div className="relative w-full h-[280px] md:h-[360px] border-b-2 border-foreground overflow-hidden">
      <div className="absolute inset-0 bg-foreground/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-105 transition-transform duration-700 ease-out"
      />
    </div>
    <div className="flex-1 p-6 flex flex-col justify-between">
      <div>
        <div className="font-mono text-xs uppercase tracking-widest mb-3 text-foreground/60">{category}</div>
        <h3 className="font-clash text-2xl md:text-3xl font-bold uppercase leading-none mb-3">{title}</h3>
        <p className="font-mono text-sm text-foreground/60 leading-relaxed">{description}</p>
      </div>
      <div className="mt-6 flex justify-between items-center border-t border-foreground/20 pt-4">
        <div className="w-8 h-[2px] bg-foreground group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
        <ArrowRight className="text-foreground group-hover:text-primary transition-colors group-hover:translate-x-1 transition-transform duration-300" />
      </div>
    </div>
  </Link>
);

/* ── CardSwap HMS Modules ──────────────────────────────────── */
const hmsCards = [
  {
    title: 'Emergency Response',
    dept: 'DEPT-ER-001',
    status: 'ACTIVE',
    desc: 'Real-time trauma dispatch, ICU coordination, and ambulance fleet management.',
    image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=800&auto=format&fit=crop',
    color: '#C72A09',
    to: '/emergency'
  },
  {
    title: 'Doctor Scheduling',
    dept: 'DEPT-MED-002',
    status: 'ONLINE',
    desc: 'Intelligent physician queue management and consultation calendar system.',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop',
    color: '#1B0E0D',
    to: '/doctor'
  },
  {
    title: 'AI Diagnostics',
    dept: 'DEPT-AI-003',
    status: 'LIVE',
    desc: 'Machine learning-powered symptom analysis and clinical decision support.',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=800&auto=format&fit=crop',
    color: '#31EF07',
    to: '/laboratory'
  },
  {
    title: 'Pharmacy Monitor',
    dept: 'DEPT-RX-004',
    status: 'AVAILABLE',
    desc: 'Drug inventory control, prescription validation, and automated stock alerts.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    color: '#61220F',
    to: '/pharmacy'
  },
  {
    title: 'ICU Bed Management',
    dept: 'DEPT-ICU-005',
    status: 'ICU READY',
    desc: 'Real-time bed occupancy tracking and critical care allocation system.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop',
    color: '#C72A09',
    to: '/admin'
  },
  {
    title: 'Ambulance Tracking',
    dept: 'DEPT-LOG-006',
    status: 'LIVE',
    desc: 'GPS-enabled fleet coordination with dynamic routing and ETA optimization.',
    image: 'https://images.unsplash.com/photo-1590435889753-2e452a26569e?q=80&w=800&auto=format&fit=crop',
    color: '#1B0E0D',
    to: '/emergency'
  },
  {
    title: 'Patient Health Records',
    dept: 'DEPT-EMR-007',
    status: 'ONLINE',
    desc: 'Unified EHR platform with secure access for clinical and administrative staff.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop',
    color: '#31EF07',
    to: '/patient'
  },
  {
    title: 'Laboratory Analytics',
    dept: 'DEPT-LAB-008',
    status: 'ACTIVE',
    desc: 'Automated test processing, pathology imaging, and result distribution.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f18a715?q=80&w=800&auto=format&fit=crop',
    color: '#61220F',
    to: '/laboratory'
  },
  {
    title: 'Surgery Scheduling',
    dept: 'DEPT-SUR-009',
    status: 'ONLINE',
    desc: 'Operating theatre booking, pre-op checklist, and surgical team coordination.',
    image: 'https://images.unsplash.com/photo-1551076805-e18690c5e561?q=80&w=800&auto=format&fit=crop',
    color: '#C72A09',
    to: '/appointments'
  },
  {
    title: 'Insurance Verification',
    dept: 'DEPT-FIN-010',
    status: 'AVAILABLE',
    desc: 'Automated insurance claim verification, pre-authorization, and billing integration.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
    color: '#1B0E0D',
    to: '/billing'
  }
];

const services = [
  {
    title: 'Electronic Medical Records',
    category: 'DATA SYSTEM / EMR-001',
    description: 'Secure, centralized patient health information repository with real-time access for medical staff across all departments.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-7',
    badge: 'LIVE',
    to: '/patient'
  },
  {
    title: 'Patient Registration',
    category: 'ONBOARDING / REG-002',
    description: 'Streamlined digital admission with identity verification and insurance integration.',
    image: 'https://images.unsplash.com/photo-1551076805-e18690c5e561?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-5',
    to: '/patient'
  },
  {
    title: 'ICU Monitoring',
    category: 'CRITICAL CARE / ICU-003',
    description: 'Continuous vital sign tracking and automated alert systems for intensive care management.',
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-4',
    badge: 'LIVE',
    to: '/admin'
  },
  {
    title: 'Laboratory Reports',
    category: 'DIAGNOSTICS / LAB-004',
    description: 'Automated test result routing, pathology imaging, and diagnostic data synthesis.',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f18a715?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-4',
    to: '/laboratory'
  },
  {
    title: 'Pharmacy Management',
    category: 'DISPENSARY / RX-005',
    description: 'Inventory tracking, prescription fulfillment, and drug interaction safety checks.',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-4',
    to: '/pharmacy'
  },
  {
    title: 'Ambulance Tracking',
    category: 'LOGISTICS / LOG-006',
    description: 'GPS-enabled fleet management and emergency response routing for minimal ETA.',
    image: 'https://images.unsplash.com/photo-1590435889753-2e452a26569e?q=80&w=1200&auto=format&fit=crop',
    colSpan: 'md:col-span-12',
    badge: 'LIVE',
    to: '/emergency'
  }
];

const quickStats = [
  { label: 'ICU Beds Available', value: '4', icon: Bed, color: 'text-primary' },
  { label: 'Active Doctors', value: '47', icon: Stethoscope, color: 'text-[#31EF07]' },
  { label: 'Avg Response', value: '<5min', icon: Zap, color: 'text-primary' },
  { label: 'Patients Today', value: '312', icon: Heart, color: 'text-[#31EF07]' },
];

const departments = [
  { name: 'Emergency', icon: Zap, path: '/emergency', color: '#C72A09' },
  { name: 'Cardiology', icon: Heart, path: '/appointments', color: '#C72A09' },
  { name: 'Laboratory', icon: FlaskConical, path: '/laboratory', color: '#1B0E0D' },
  { name: 'Pharmacy', icon: Pill, path: '/pharmacy', color: '#1B0E0D' },
  { name: 'Ambulance', icon: Truck, path: '/emergency', color: '#C72A09' },
  { name: 'ICU', icon: Activity, path: '/admin', color: '#C72A09' },
  { name: 'Neurology', icon: Brain, path: '/appointments', color: '#1B0E0D' },
  { name: 'Pediatrics', icon: Baby, path: '/appointments', color: '#1B0E0D' },
];

/* ══════════════════════════════════════════════════════════════
   LANDING PAGE
══════════════════════════════════════════════════════════════ */
const LandingPage = () => {
  return (
    <div className="min-h-screen w-full">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative h-screen w-full bg-[#1B0E0D] overflow-hidden flex flex-col justify-end p-6 md:p-12 text-[#E3E2DE]">
        <div className="absolute inset-0 opacity-55">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"
            alt="Hospital Emergency Wing"
            className="w-full h-full object-cover grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B0E0D] via-[#1B0E0D]/40 to-transparent" />
        </div>

        {/* Decorative lines */}
        <div className="absolute top-0 left-12 w-[1px] h-full bg-[#E3E2DE]/10" />
        <div className="absolute top-0 right-12 w-[1px] h-full bg-[#E3E2DE]/10" />

        {/* Live status top-right */}
        <div className="absolute top-28 right-6 md:right-12 flex flex-col items-end gap-2 font-mono text-xs uppercase tracking-widest">
          <div className="flex items-center gap-2 text-[#31EF07]">
            <div className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
            SYSTEM OPERATIONAL
          </div>
          <div className="text-[#E3E2DE]/50">REDCHERRY_OS v4.0.0</div>
        </div>

        <div className="relative z-10 flex flex-col gap-10 w-full max-w-[1800px] mx-auto">
          <h1 className="font-clash text-[16vw] md:text-[13.5vw] font-bold uppercase leading-[0.8] tracking-[-0.05em] flex flex-col text-[#E3E2DE]">
            <motion.span
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              EMERGENCY
            </motion.span>
            <motion.span
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              className="md:ml-[12vw] text-[#C72A09]"
            >
              CARE
            </motion.span>
            <motion.span
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
              className="md:ml-[22vw]"
            >
              REDEFINED
            </motion.span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="flex flex-col lg:flex-row justify-between items-start lg:items-end border-t border-[#E3E2DE]/20 pt-8 gap-8"
          >
            <div className="flex flex-wrap gap-8 font-mono text-xs md:text-sm uppercase tracking-widest">
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/50">ICU Status</span>
                <span className="text-[#C72A09] flex items-center gap-2">
                  <div className="size-2 bg-[#C72A09] rounded-full animate-pulse" />
                  4 Beds Available
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/50">Ambulance ETA</span>
                <span className="text-[#E3E2DE]">&lt;5 minutes</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/50">Emergency Hotline</span>
                <span className="text-[#C72A09] font-bold text-lg leading-none">911-RC-MED</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[#E3E2DE]/50">Patient Support</span>
                <span className="text-[#31EF07] flex items-center gap-2">
                  <Activity size={14} className="animate-pulse" />
                  LIVE ONLINE
                </span>
              </div>
            </div>

            <Link
              to="/appointments"
              className="group flex items-center justify-between w-full lg:w-auto bg-primary text-[#E3E2DE] px-8 py-6 font-clash text-2xl uppercase font-bold hover:bg-[#31EF07] hover:text-[#1B0E0D] transition-colors duration-300"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="ml-8 group-hover:rotate-45 transition-transform duration-300" size={32} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── QUICK STATS ──────────────────────────────────────── */}
      <section className="bg-foreground text-background py-8 px-6 md:px-12 border-y-2 border-foreground">
        <div className="max-w-[1800px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x-2 divide-background/10">
          {quickStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-2 px-8 py-4 first:pl-0"
            >
              <stat.icon size={20} className={stat.color} />
              <div className={`font-clash text-5xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="font-mono text-xs uppercase tracking-widest text-background/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MANIFESTO ────────────────────────────────────────── */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-background border-b-2 border-foreground">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-3 font-mono text-xs uppercase tracking-widest flex flex-col gap-4">
            <div className="border-b-2 border-foreground pb-2">[01] SYSTEM MANIFESTO</div>
            <div className="text-foreground/50">v4.0.0 / REDCHERRY_OS</div>
            <div className="mt-4 size-12 border-2 border-foreground flex items-center justify-center">
              <div className="size-4 bg-primary" />
            </div>
            <div className="mt-4 flex flex-col gap-2 text-foreground/40">
              <div>FOUNDED 2018</div>
              <div>JOINT COMMISSION CERTIFIED</div>
              <div>ISO 27001 COMPLIANT</div>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="md:col-span-9 font-clash text-3xl md:text-5xl lg:text-6xl font-medium leading-[1.1] uppercase tracking-[-0.02em]"
          >
            RedCherry Hospital operates at the intersection of{' '}
            <span className="text-muted">AI-powered diagnostics</span> and{' '}
            <span className="text-muted">emergency readiness</span>. We deliver a{' '}
            <span className="text-muted">patient-first ecosystem</span> powered by{' '}
            <span className="text-primary">smart hospital infrastructure</span>,{' '}
            <span className="text-muted">advanced digital medical systems</span>, and{' '}
            <span className="text-primary">real-time care coordination</span>.
          </motion.div>
        </div>
      </section>

      {/* ── DEPARTMENT QUICK ACCESS ─────────────────────────── */}
      <section className="py-16 px-6 md:px-12 bg-background border-b-2 border-foreground">
        <div className="max-w-[1800px] mx-auto">
          <div className="font-mono text-xs uppercase tracking-widest text-foreground/50 mb-8">[02] DEPARTMENT ACCESS</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-0 border-2 border-foreground">
            {departments.map((dept, i) => (
              <Link
                key={i}
                to={dept.path}
                className="group flex flex-col items-center justify-center gap-3 p-6 border-r-2 border-b-2 md:border-b-0 border-foreground last:border-r-0 hover:bg-foreground hover:text-background transition-colors duration-200"
              >
                <dept.icon size={24} />
                <span className="font-mono text-xs uppercase tracking-wider text-center">{dept.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPARTMENT DIVIDER RIBBON ────────────────────────── */}
      <DividerRibbon text="EMERGENCY • CARDIOLOGY • RADIOLOGY • ICU • SURGERY • NEUROLOGY" />

      {/* ── SERVICES GRID ────────────────────────────────────── */}
      <section id="services" className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6"
          >
            <h2 className="font-clash text-6xl md:text-8xl font-bold uppercase tracking-[-0.03em] leading-none">
              CORE<br />FEATURES
            </h2>
            <div className="hidden md:block font-mono text-sm uppercase max-w-xs text-foreground/60 leading-relaxed">
              Comprehensive hospital management architecture designed for civilian-scale healthcare operations.
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={svc.colSpan}
              >
                <ServiceCard
                  title={svc.title}
                  category={svc.category}
                  description={svc.description}
                  image={svc.image}
                  colSpan="w-full h-full"
                  badge={svc.badge}
                  to={svc.to}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CARDSWAP HMS SHOWCASE ────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 bg-foreground text-background overflow-hidden">
        <div className="max-w-[1800px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-widest text-background/50 mb-4">[03] HMS LIVE MODULES</div>
              <h2 className="font-clash text-5xl md:text-7xl font-bold uppercase tracking-[-0.03em] leading-none">
                HOSPITAL<br />SYSTEMS
              </h2>
            </div>
            <div className="font-mono text-sm max-w-xs text-background/60 uppercase tracking-wide leading-relaxed">
              Explore all active RedCherry Hospital operational modules — clinical, administrative &amp; emergency.
            </div>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* CardSwap */}
            <div className="flex-1 flex justify-center items-center min-h-[500px]">
              <CardSwap
                width={380}
                height={480}
                cardDistance={55}
                verticalDistance={65}
                delay={4000}
                pauseOnHover={true}
                skewAmount={5}
                easing="elastic"
              >
                {hmsCards.map((card) => (
                  <Card key={card.title} className="p-0 overflow-hidden group">
                    <div className="relative h-full w-full flex flex-col">
                      {/* Image */}
                      <div className="flex-1 overflow-hidden relative">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1B0E0D] via-[#1B0E0D]/20 to-transparent" />
                        {/* Status badge */}
                        <div className="absolute top-4 left-4 bg-[#31EF07] text-[#1B0E0D] font-mono text-[10px] font-bold uppercase px-2 py-1">
                          {card.status}
                        </div>
                      </div>
                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-[#E3E2DE]">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#E3E2DE]/50 mb-2">{card.dept}</div>
                        <h3 className="font-clash text-2xl font-bold uppercase leading-none mb-2">{card.title}</h3>
                        <p className="font-mono text-xs text-[#E3E2DE]/60 leading-relaxed max-w-[90%]">{card.desc}</p>
                        <Link
                          to={card.to}
                          className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#31EF07] hover:gap-4 transition-all duration-200"
                        >
                          ACCESS MODULE <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>

            {/* Module list */}
            <div className="flex-1 flex flex-col gap-0 border-2 border-background/10">
              {hmsCards.slice(0, 6).map((card, i) => (
                <Link
                  key={i}
                  to={card.to}
                  className="group flex items-center justify-between p-5 border-b border-background/10 hover:bg-background/5 transition-colors duration-200"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-xs text-background/30">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <div className="font-clash text-lg font-bold uppercase">{card.title}</div>
                      <div className="font-mono text-xs text-background/40 uppercase">{card.dept}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-[#31EF07] text-[#1B0E0D] font-mono text-[10px] font-bold uppercase px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {card.status}
                    </div>
                    <ArrowRight size={16} className="text-background/30 group-hover:text-[#31EF07] group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECOND DIVIDER ───────────────────────────────────── */}
      <DividerRibbon text="PHARMACY • LABORATORY • TELEMEDICINE • BLOOD BANK • PEDIATRICS" />

      {/* ── CTA SECTION ──────────────────────────────────────── */}
      <section className="py-24 px-6 md:px-12 bg-background border-b-2 border-foreground">
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <div className="font-mono text-xs uppercase tracking-widest text-foreground/50 mb-6">[04] PATIENT SERVICES</div>
            <h2 className="font-clash text-6xl md:text-8xl font-bold uppercase leading-none tracking-[-0.04em] mb-8">
              YOUR CARE,<br />
              <span className="text-primary">OUR</span><br />
              PRIORITY
            </h2>
            <p className="font-mono text-sm text-foreground/60 max-w-lg leading-relaxed">
              Access all RedCherry Hospital services through our integrated digital platform. Book appointments, view medical records, manage prescriptions, and connect with specialists — all in one place.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col gap-4">
            <Link
              to="/patient"
              className="group flex items-center justify-between w-full bg-primary text-[#E3E2DE] px-8 py-6 font-clash text-xl uppercase font-bold hover:bg-[#31EF07] hover:text-[#1B0E0D] transition-colors duration-300"
            >
              <span>Patient Portal</span>
              <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" size={24} />
            </Link>
            <Link
              to="/emergency"
              className="group flex items-center justify-between w-full border-2 border-foreground px-8 py-6 font-clash text-xl uppercase font-bold hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              <span>Emergency</span>
              <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" size={24} />
            </Link>
            <Link
              to="/appointments"
              className="group flex items-center justify-between w-full border-2 border-foreground px-8 py-6 font-clash text-xl uppercase font-bold hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="group-hover:rotate-45 transition-transform duration-300" size={24} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
