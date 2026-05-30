import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight, ArrowRight, X, ChevronUp,
  AlertTriangle, Microscope, CreditCard, Calendar, FlaskConical, Pill, BarChart3
} from 'lucide-react';
import { Link } from 'react-router';
import Footer from '../components/Footer';

/* ══════════════════════════════════════════════════════════════
   HOSPITAL SERVICE DATA (for HospitalFileWallet)
══════════════════════════════════════════════════════════════ */
interface HospitalService {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  dept: string;
  status: 'ACTIVE' | 'LIVE' | 'ONLINE' | 'OPERATIONAL';
  icon: React.ElementType;
  accentColor: string;
  gradient: string;
  to: string;
  stats: { label: string; value: string }[];
  features: string[];
  description: string;
}

const HOSPITAL_SERVICES: HospitalService[] = [
  {
    id: 'svc-1',
    code: 'DEPT-EMR-001',
    title: 'Electronic Medical Records',
    subtitle: 'Unified Patient Health Platform',
    dept: 'Health Informatics',
    status: 'LIVE',
    icon: Microscope,
    accentColor: '#C72A09',
    gradient: 'from-[#1B0E0D] via-[#2D1410] to-[#3E1A12]',
    to: '/patient',
    stats: [
      { label: 'Patient Records', value: '48,200+' },
      { label: 'Daily Queries', value: '12,400' },
      { label: 'Uptime', value: '99.97%' },
    ],
    features: [
      'Real-time record access across all departments',
      'AI-assisted clinical decision support',
      'HL7 FHIR compliant data exchange',
      'End-to-end encryption & audit trails',
      'Telemedicine record integration',
    ],
    description: 'Centralized, secure patient health repository with real-time access for all clinical staff. Our EMR system unifies diagnostics, prescriptions, lab results, and care history into one intelligent platform.',
  },
  {
    id: 'svc-2',
    code: 'DEPT-ERU-002',
    title: 'Emergency Response',
    subtitle: 'Trauma & Critical Care Unit',
    dept: 'Emergency Medicine',
    status: 'LIVE',
    icon: AlertTriangle,
    accentColor: '#C72A09',
    gradient: 'from-[#2A0606] via-[#1B0E0D] to-[#0D0505]',
    to: '/emergency',
    stats: [
      { label: 'Avg Response', value: '<4 min' },
      { label: 'ICU Beds', value: '24' },
      { label: 'Fleet Units', value: '6 AMB' },
    ],
    features: [
      'Real-time ambulance GPS & dispatch',
      'ICU bed occupancy tracking',
      'Trauma team instant notification',
      'Live blood bank monitoring',
      '24/7 emergency triage hotline',
    ],
    description: 'Rapid-response critical care coordination integrating ambulance dispatch, ICU management, trauma team alerting, and real-time patient status monitoring for life-critical situations.',
  },
  {
    id: 'svc-3',
    code: 'DEPT-LAB-003',
    title: 'Laboratory & Diagnostics',
    subtitle: 'Advanced Pathology Services',
    dept: 'Clinical Laboratory',
    status: 'OPERATIONAL',
    icon: FlaskConical,
    accentColor: '#31EF07',
    gradient: 'from-[#0A1F0A] via-[#0D2610] to-[#122E14]',
    to: '/laboratory',
    stats: [
      { label: 'Tests Today', value: '247' },
      { label: 'Turnaround', value: '2–4 hrs' },
      { label: 'Accuracy', value: '99.8%' },
    ],
    features: [
      '14-panel diagnostic test booking',
      'Real-time sample pipeline tracking',
      'Radiology & imaging upload portal',
      'Critical result instant alerting',
      'Automated report distribution',
    ],
    description: 'Full-spectrum laboratory management from blood panels to MRI analysis. Our automated pipeline tracks every sample from collection through analysis to physician delivery with critical result escalation.',
  },
  {
    id: 'svc-4',
    code: 'DEPT-RX-004',
    title: 'Pharmacy & Dispensary',
    subtitle: 'Intelligent Drug Management',
    dept: 'Clinical Pharmacy',
    status: 'ACTIVE',
    icon: Pill,
    accentColor: '#E3E2DE',
    gradient: 'from-[#1B0E0D] via-[#261510] to-[#1B0E0D]',
    to: '/pharmacy',
    stats: [
      { label: 'Medicines Stocked', value: '3,200+' },
      { label: 'Daily Scripts', value: '184' },
      { label: 'Interaction Checks', value: '100%' },
    ],
    features: [
      'Real-time drug inventory control',
      'Automated interaction safety checks',
      'Prescription validation workflow',
      'Smart reorder & supplier ordering',
      'Controlled substance audit trail',
    ],
    description: 'Integrated pharmacy platform managing inventory, prescription validation, drug interaction screening, and supplier procurement — ensuring zero dispensing errors and full regulatory compliance.',
  },
  {
    id: 'svc-5',
    code: 'DEPT-APT-005',
    title: 'Appointment Booking',
    subtitle: 'Intelligent OPD Scheduling',
    dept: 'Outpatient Services',
    status: 'ONLINE',
    icon: Calendar,
    accentColor: '#C72A09',
    gradient: 'from-[#1B0E0D] via-[#200F0D] to-[#2A1210]',
    to: '/appointments',
    stats: [
      { label: 'Doctors', value: '47 Active' },
      { label: 'Slots Today', value: '24 Open' },
      { label: 'Telemedicine', value: 'Available' },
    ],
    features: [
      '4-step guided booking flow',
      'Multi-specialty doctor search',
      'Insurance pre-verification',
      'In-person & telemedicine options',
      'Automated reminder system',
    ],
    description: 'Smart appointment engine covering 8 specialties with real-time slot availability, insurance verification, and telemedicine support — reducing wait times and streamlining the full OPD journey.',
  },
  {
    id: 'svc-6',
    code: 'DEPT-FIN-006',
    title: 'Billing & Insurance',
    subtitle: 'Financial Operations Center',
    dept: 'Finance & Accounts',
    status: 'ACTIVE',
    icon: CreditCard,
    accentColor: '#31EF07',
    gradient: 'from-[#0A1A0A] via-[#0E1E0A] to-[#122410]',
    to: '/billing',
    stats: [
      { label: 'Revenue Today', value: '$48,250' },
      { label: 'Claims Pending', value: '43' },
      { label: 'Settlement Rate', value: '94%' },
    ],
    features: [
      'Real-time revenue & KPI tracking',
      'Multi-insurer claim submission',
      'ICD-10 diagnosis code mapping',
      'Overdue bill automation & reminders',
      'Recharts financial visualisation',
    ],
    description: 'End-to-end billing management integrating insurance claims, payment processing, and financial analytics — with automated overdue reminders and multi-insurer support for seamless revenue cycle management.',
  },
];

/* ══════════════════════════════════════════════════════════════
   HOSPITAL FILE WALLET
══════════════════════════════════════════════════════════════ */
function HospitalFileCard({
  service,
  index,
  totalCards,
  isActive,
  isHovered,
  onClick,
}: {
  service: HospitalService;
  index: number;
  totalCards: number;
  isActive: boolean;
  isHovered: boolean;
  onClick: () => void;
}) {
  const Icon = service.icon;

  // Fan-out y offsets
  const restY = index * 18;
  const hoverY = -180 + index * 72;
  const activeY = -60;

  const yOffset = isActive ? activeY : isHovered ? hoverY : restY;
  const zIndex = isActive ? 60 : isHovered ? 20 + index : 10 + index;
  const scale = isActive ? 1.04 : isHovered ? 1 : 1 - (totalCards - 1 - index) * 0.03;
  const brightness = isActive ? 1 : isHovered ? 1 : 0.55 + index * 0.08;

  return (
    <motion.div
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      animate={{ y: yOffset, scale, zIndex, filter: `brightness(${brightness})` }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={`absolute left-0 w-full cursor-pointer border-2 border-[#E3E2DE]/10 overflow-hidden bg-gradient-to-br ${service.gradient}`}
      style={{ top: '-10px', height: 200, transformOrigin: 'bottom center' }}
    >
      {/* Noise texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }}
      />

      {/* Shine */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />

      <div className="relative h-full p-5 flex flex-col justify-between font-mono select-none">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#E3E2DE]/40 mb-1">{service.code}</div>
            <div className="font-clash text-lg font-bold uppercase text-[#E3E2DE] leading-none">{service.title}</div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div
              className="text-[9px] font-bold px-2 py-0.5 uppercase tracking-widest"
              style={{ background: service.accentColor, color: service.accentColor === '#E3E2DE' ? '#1B0E0D' : '#E3E2DE' }}
            >
              {service.status}
            </div>
            <Icon size={18} color={service.accentColor} />
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-end justify-between">
          <div className="text-[10px] uppercase tracking-widest text-[#E3E2DE]/40">{service.dept}</div>
          <div className="flex gap-3">
            {service.stats.slice(0, 2).map((s) => (
              <div key={s.label} className="text-right">
                <div className="font-clash text-xs font-bold text-[#E3E2DE]">{s.value}</div>
                <div className="text-[8px] uppercase tracking-wider text-[#E3E2DE]/30">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Expanded Service Detail Panel ─────────────────────────── */
function ServiceDetailPanel({ service, onClose }: { service: HospitalService; onClose: () => void }) {
  const Icon = service.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="border-2 border-[#E3E2DE]/20 bg-[#1B0E0D] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div
        className="relative px-8 py-6 border-b-2 border-[#E3E2DE]/10 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${service.accentColor}22 0%, transparent 60%)` }}
      >
        <div
          className="absolute right-0 top-0 bottom-0 w-1"
          style={{ background: service.accentColor }}
        />
        <div className="absolute bottom-0 right-12 font-clash text-[8vw] font-bold uppercase text-[#E3E2DE]/[0.03] pointer-events-none leading-none">
          {service.title.split(' ')[0]}
        </div>
        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="size-10 flex items-center justify-center border-2"
                style={{ borderColor: service.accentColor }}
              >
                <Icon size={18} style={{ color: service.accentColor }} />
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#E3E2DE]/40">{service.code}</div>
                <div
                  className="font-mono text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 w-fit mt-1"
                  style={{ background: service.accentColor, color: service.accentColor === '#E3E2DE' ? '#1B0E0D' : '#E3E2DE' }}
                >
                  {service.status}
                </div>
              </div>
            </div>
            <h3 className="font-clash text-3xl md:text-4xl font-bold uppercase text-[#E3E2DE] leading-none">
              {service.title}
            </h3>
            <div className="font-mono text-xs text-[#E3E2DE]/50 mt-1 uppercase tracking-widest">{service.subtitle}</div>
          </div>
          <button
            onClick={onClose}
            className="size-9 border-2 border-[#E3E2DE]/20 flex items-center justify-center text-[#E3E2DE]/50 hover:text-[#E3E2DE] hover:border-[#E3E2DE]/60 transition-colors shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left: description + features */}
        <div className="flex flex-col gap-6">
          <p className="font-mono text-sm text-[#E3E2DE]/60 leading-relaxed">{service.description}</p>

          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#E3E2DE]/30 mb-3">Key Features</div>
            <ul className="flex flex-col gap-2">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-3 font-mono text-xs text-[#E3E2DE]/70">
                  <span className="size-1.5 mt-1.5 shrink-0 rounded-full" style={{ background: service.accentColor }} />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: stats + CTA */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#E3E2DE]/30 mb-3">Live Metrics</div>
            <div className="grid grid-cols-1 gap-0 border-2 border-[#E3E2DE]/10">
              {service.stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex items-center justify-between px-5 py-4 border-b border-[#E3E2DE]/10 last:border-b-0"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#E3E2DE]/40">{s.label}</span>
                  <span className="font-clash text-xl font-bold" style={{ color: service.accentColor }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          <Link
            to={service.to}
            className="group flex items-center justify-between w-full px-6 py-5 font-clash text-lg uppercase font-bold transition-all duration-300 border-2"
            style={{
              borderColor: service.accentColor,
              color: service.accentColor,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = service.accentColor;
              (e.currentTarget as HTMLAnchorElement).style.color = service.accentColor === '#E3E2DE' ? '#1B0E0D' : '#E3E2DE';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
              (e.currentTarget as HTMLAnchorElement).style.color = service.accentColor;
            }}
          >
            <span>Access {service.title.split(' ')[0]} Portal</span>
            <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   MAIN WALLET COMPONENT
══════════════════════════════════════════════════════════════ */
function HospitalFileWallet() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const activeService = HOSPITAL_SERVICES.find((s) => s.id === activeId) ?? null;

  return (
    <div className="w-full" onClick={() => setActiveId(null)}>
      {/* Two-column layout: wallet left, list right */}
      <div className="flex flex-col xl:flex-row gap-16 items-start">

        {/* ── LEFT: File Holder + Cards ─────────────────────── */}
        <div className="flex-shrink-0 w-full xl:w-[440px] flex flex-col items-center">

          {/* Wallet container */}
          <div
            className="relative w-full max-w-[420px]"
            style={{ height: 580 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Stacked service cards (rendered behind the folder) */}
            <div
              className="absolute inset-x-6"
              style={{ top: 60, bottom: 0, perspective: 1200 }}
            >
              {HOSPITAL_SERVICES.map((service, index) => (
                <HospitalFileCard
                  key={service.id}
                  service={service}
                  index={index}
                  totalCards={HOSPITAL_SERVICES.length}
                  isActive={activeId === service.id}
                  isHovered={isHovered && !activeId}
                  onClick={() => setActiveId(activeId === service.id ? null : service.id)}
                />
              ))}
            </div>

            {/* Hospital File Folder (front face) */}
            <motion.div
              className="absolute inset-0 z-30 overflow-hidden"
              style={{ borderRadius: 0 }}
              animate={{
                rotateX: isHovered ? 4 : 0,
                y: isHovered ? 4 : 0,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            >
              {/* Tab at top */}
              <div className="absolute top-0 left-8 w-32 h-10 bg-[#0D0806] border-2 border-[#E3E2DE]/10 border-b-0 flex items-center px-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#E3E2DE]/30">PATIENT FILE</span>
              </div>

              {/* Main body */}
              <div
                className="absolute inset-0 top-8 bg-[#0D0806] border-2 border-[#E3E2DE]/10 flex flex-col items-center justify-center text-center"
              >
                {/* Leather noise */}
                <div
                  className="absolute inset-0 opacity-40 pointer-events-none mix-blend-multiply"
                  style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")" }}
                />
                {/* Stitching border */}
                <div className="absolute inset-4 border border-dashed border-[#E3E2DE]/[0.06] pointer-events-none" />
                {/* Subtle gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
                {/* Slot shadow */}
                <div className="absolute top-0 inset-x-10 h-1.5 bg-black/60 blur-sm" />

                {/* Hospital identity */}
                <div className="relative z-10 flex flex-col items-center gap-3 px-8">
                  <div className="size-14 border-2 border-[#C72A09] flex items-center justify-center mb-2">
                    <div className="size-6 bg-[#C72A09]" />
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#E3E2DE]/25">
                    Est. 2018 · Joint Commission Certified
                  </div>
                  <div className="font-clash text-3xl md:text-4xl font-bold uppercase text-[#E3E2DE] leading-none tracking-[-0.03em] text-center">
                    REDCHERRY<br />
                    <span className="text-[#C72A09]">HOSPITAL</span>
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#E3E2DE]/25 mt-1">
                    Services & Departments
                  </div>

                  <motion.div
                    className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-[#E3E2DE]/20"
                    animate={{ opacity: isHovered ? 0.6 : 0.2 }}
                  >
                    <ChevronUp size={10} className={isHovered ? 'animate-bounce' : ''} />
                    {activeId ? 'Click background to close' : isHovered ? 'Select a service' : 'Hover to explore'}
                  </motion.div>
                </div>

                {/* Bottom info strip */}
                <div className="absolute bottom-0 inset-x-0 border-t border-[#E3E2DE]/[0.07] px-6 py-3 flex items-center justify-between">
                  <div className="font-mono text-[8px] uppercase tracking-widest text-[#E3E2DE]/20">RC-HMS v4.0.0</div>
                  <div className="flex items-center gap-1.5">
                    <div className="size-1.5 rounded-full bg-[#31EF07] animate-pulse" />
                    <span className="font-mono text-[8px] uppercase tracking-widest text-[#31EF07]/60">All Systems Operational</span>
                  </div>
                </div>
              </div>

              {/* Folder back layer (depth) */}
              <div className="absolute inset-0 bg-[#070504] -z-10 translate-y-3 scale-[0.98]" />
            </motion.div>
          </div>

          {/* Service dots indicator */}
          <div className="flex items-center gap-2 mt-6">
            {HOSPITAL_SERVICES.map((s) => (
              <button
                key={s.id}
                onClick={(e) => { e.stopPropagation(); setActiveId(activeId === s.id ? null : s.id); }}
                className="size-2 border border-[#E3E2DE]/30 transition-all duration-300"
                style={{
                  background: activeId === s.id ? s.accentColor : 'transparent',
                  borderColor: activeId === s.id ? s.accentColor : undefined,
                }}
              />
            ))}
          </div>
          <div className="mt-2 font-mono text-[9px] uppercase tracking-widest text-[#E3E2DE]/20 text-center">
            {HOSPITAL_SERVICES.length} Services Available
          </div>
        </div>

        {/* ── RIGHT: Detail Panel or Service List ───────────── */}
        <div className="flex-1 w-full min-h-[420px]">
          <AnimatePresence mode="wait">
            {activeService ? (
              <ServiceDetailPanel
                key={activeService.id}
                service={activeService}
                onClose={() => setActiveId(null)}
              />
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-0 border-2 border-[#E3E2DE]/10"
              >
                {/* Column headers */}
                <div className="grid grid-cols-12 px-6 py-3 border-b border-[#E3E2DE]/10">
                  <div className="col-span-1 font-mono text-[8px] uppercase tracking-widest text-[#E3E2DE]/20">#</div>
                  <div className="col-span-5 font-mono text-[8px] uppercase tracking-widest text-[#E3E2DE]/20">Service</div>
                  <div className="col-span-3 font-mono text-[8px] uppercase tracking-widest text-[#E3E2DE]/20 hidden md:block">Dept</div>
                  <div className="col-span-2 font-mono text-[8px] uppercase tracking-widest text-[#E3E2DE]/20">Status</div>
                  <div className="col-span-1" />
                </div>

                {HOSPITAL_SERVICES.map((svc, i) => {
                  const Icon = svc.icon;
                  return (
                    <motion.button
                      key={svc.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.4 }}
                      onClick={(e) => { e.stopPropagation(); setActiveId(svc.id); }}
                      className="group grid grid-cols-12 px-6 py-5 border-b border-[#E3E2DE]/10 last:border-b-0 hover:bg-[#E3E2DE]/[0.04] transition-colors duration-200 text-left w-full items-center"
                    >
                      <div className="col-span-1 font-mono text-xs text-[#E3E2DE]/20">
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <div className="col-span-5 flex items-center gap-3">
                        <div
                          className="size-8 flex items-center justify-center border shrink-0 transition-colors duration-200"
                          style={{ borderColor: `${svc.accentColor}40` }}
                        >
                          <Icon size={14} style={{ color: svc.accentColor }} />
                        </div>
                        <div>
                          <div className="font-clash text-sm font-bold uppercase text-[#E3E2DE] leading-none">
                            {svc.title}
                          </div>
                          <div className="font-mono text-[9px] uppercase tracking-wider text-[#E3E2DE]/30 mt-0.5">
                            {svc.code}
                          </div>
                        </div>
                      </div>
                      <div className="col-span-3 font-mono text-xs text-[#E3E2DE]/40 hidden md:block">
                        {svc.dept}
                      </div>
                      <div className="col-span-2">
                        <span
                          className="font-mono text-[9px] font-bold uppercase px-2 py-1 tracking-widest"
                          style={{
                            background: `${svc.accentColor}22`,
                            color: svc.accentColor,
                            border: `1px solid ${svc.accentColor}40`,
                          }}
                        >
                          {svc.status}
                        </span>
                      </div>
                      <div className="col-span-1 flex justify-end">
                        <ArrowRight
                          size={14}
                          style={{ color: svc.accentColor }}
                          className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200"
                        />
                      </div>
                    </motion.button>
                  );
                })}

                {/* Footer hint */}
                <div className="px-6 py-4 border-t border-[#E3E2DE]/10 flex items-center justify-between">
                  <div className="font-mono text-[9px] uppercase tracking-widest text-[#E3E2DE]/20">
                    Hover wallet · Select a service card
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 size={10} className="text-[#31EF07]/60" />
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#31EF07]/60">
                      All systems nominal
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const Services = () => {
  return (
    <div className="min-h-screen w-full bg-[#0A0705] flex flex-col">
      <div className="flex-1 w-full max-w-[1800px] mx-auto pt-32 pb-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-[#E3E2DE]/30 mb-4">[03] INTERACTIVE SERVICES</div>
            <h1 className="font-clash text-6xl md:text-8xl font-bold uppercase tracking-[-0.03em] leading-none text-[#E3E2DE]">
              CORE<br />
              <span className="text-[#C72A09]">FEATURES</span>
            </h1>
          </div>
          <div className="font-mono text-sm uppercase max-w-xs text-[#E3E2DE]/30 leading-relaxed">
            Hover the hospital file to fan out all services. Click any service card or row to explore full details.
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <HospitalFileWallet />
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
