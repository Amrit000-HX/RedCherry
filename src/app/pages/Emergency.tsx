import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  Ambulance,
  Droplets,
  Phone,
  Radio,
  Activity,
  MapPin,
  Clock,
  User,
  ChevronDown,
  Zap,
  Shield,
  HeartPulse,
  Siren,
} from 'lucide-react';
import { Link } from 'react-router';
import Footer from '../components/Footer';

// ─── ICU Bed Data ────────────────────────────────────────────────────────────
const ICU_BEDS = [
  { id: 'BED-ICU-01', status: 'OCCUPIED',     patientCode: 'RC-PAT-4821' },
  { id: 'BED-ICU-02', status: 'AVAILABLE',    patientCode: null },
  { id: 'BED-ICU-03', status: 'OCCUPIED',     patientCode: 'RC-PAT-3374' },
  { id: 'BED-ICU-04', status: 'RESERVED',     patientCode: null },
  { id: 'BED-ICU-05', status: 'OCCUPIED',     patientCode: 'RC-PAT-9012' },
  { id: 'BED-ICU-06', status: 'MAINTENANCE',  patientCode: null },
  { id: 'BED-ICU-07', status: 'AVAILABLE',    patientCode: null },
  { id: 'BED-ICU-08', status: 'OCCUPIED',     patientCode: 'RC-PAT-5563' },
];

// ─── Ambulance Fleet Data ────────────────────────────────────────────────────
const AMBULANCES = [
  { id: 'RC-AMB-001', status: 'DISPATCHED',  location: 'Midtown Ave',       eta: '4 min',  crew: 'Unit Alpha' },
  { id: 'RC-AMB-002', status: 'AVAILABLE',   location: 'Base Station HQ',   eta: null,     crew: 'Unit Bravo' },
  { id: 'RC-AMB-003', status: 'EN ROUTE',    location: 'Westfield Blvd',    eta: '9 min',  crew: 'Unit Charlie' },
  { id: 'RC-AMB-004', status: 'AVAILABLE',   location: 'Northpark Terminal', eta: null,    crew: 'Unit Delta' },
  { id: 'RC-AMB-005', status: 'MAINTENANCE', location: 'Garage Bay 3',      eta: null,     crew: '—' },
  { id: 'RC-AMB-006', status: 'DISPATCHED',  location: 'Harbor District',   eta: '12 min', crew: 'Unit Echo' },
];

// ─── Trauma Team Data ────────────────────────────────────────────────────────
const TRAUMA_TEAM = [
  { name: 'Dr. Arvind Shah',     role: 'Trauma Surgeon',  status: 'ON DUTY',  ext: '3301' },
  { name: 'Dr. Priya Menon',     role: 'ER Physician',    status: 'ON DUTY',  ext: '3302' },
  { name: 'Dr. Carlos Reyes',    role: 'Neurosurgeon',    status: 'ON CALL',  ext: '3303' },
  { name: 'Nurse Lena Kovacs',   role: 'ICU Nurse',       status: 'ON DUTY',  ext: '3304' },
  { name: 'Nurse Syed Tariq',    role: 'ER Nurse',        status: 'ON DUTY',  ext: '3305' },
  { name: 'Para. Jess Okonkwo',  role: 'Paramedic',       status: 'DISPATCH', ext: '3306' },
];

// ─── Active Cases ────────────────────────────────────────────────────────────
const ACTIVE_CASES = [
  {
    caseId:  'CASE-ERU-0091',
    priority: 'CRITICAL',
    patientId: 'RC-PAT-4821',
    condition: 'Cardiac Arrest — V-Fib',
    team: 'Dr. Shah + Unit Alpha',
    elapsed: '00:08:42',
  },
  {
    caseId:  'CASE-ERU-0092',
    priority: 'HIGH',
    patientId: 'RC-PAT-6644',
    condition: 'Multiple Trauma — MVA',
    team: 'Dr. Menon + Unit Charlie',
    elapsed: '00:23:15',
  },
  {
    caseId:  'CASE-ERU-0093',
    priority: 'MODERATE',
    patientId: 'RC-PAT-7789',
    condition: 'Respiratory Distress',
    team: 'Dr. Reyes + Unit Bravo',
    elapsed: '00:37:58',
  },
];

// ─── Blood Bank ──────────────────────────────────────────────────────────────
const BLOOD_BANK = [
  { type: 'A+',  units: 12, max: 20, level: 'GOOD'     },
  { type: 'B+',  units: 8,  max: 20, level: 'MODERATE' },
  { type: 'O+',  units: 24, max: 30, level: 'GOOD'     },
  { type: 'AB-', units: 3,  max: 20, level: 'CRITICAL' },
  { type: 'O-',  units: 6,  max: 20, level: 'LOW'      },
  { type: 'A-',  units: 9,  max: 20, level: 'MODERATE' },
  { type: 'B-',  units: 14, max: 20, level: 'GOOD'     },
  { type: 'AB+', units: 5,  max: 20, level: 'LOW'      },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const bedStatusStyle = (status: string) => {
  switch (status) {
    case 'OCCUPIED':    return 'bg-[#C72A09] text-background';
    case 'AVAILABLE':   return 'bg-[#31EF07] text-foreground';
    case 'RESERVED':    return 'bg-yellow-400 text-foreground';
    case 'MAINTENANCE': return 'bg-neutral-500 text-background';
    default:            return 'bg-neutral-400 text-background';
  }
};

const ambStatusStyle = (status: string) => {
  switch (status) {
    case 'AVAILABLE':   return 'bg-[#31EF07] text-foreground';
    case 'DISPATCHED':  return 'bg-[#C72A09] text-background';
    case 'EN ROUTE':    return 'bg-orange-500 text-background';
    case 'MAINTENANCE': return 'bg-neutral-500 text-background';
    default:            return 'bg-neutral-400';
  }
};

const bloodLevelStyle = (level: string) => {
  switch (level) {
    case 'GOOD':     return { bar: 'bg-[#31EF07]', text: 'text-[#31EF07]' };
    case 'MODERATE': return { bar: 'bg-yellow-400', text: 'text-yellow-400' };
    case 'LOW':      return { bar: 'bg-orange-500', text: 'text-orange-500' };
    case 'CRITICAL': return { bar: 'bg-[#C72A09]', text: 'text-[#C72A09]' };
    default:         return { bar: 'bg-neutral-400', text: 'text-neutral-400' };
  }
};

const priorityStyle = (priority: string) => {
  switch (priority) {
    case 'CRITICAL': return 'bg-[#C72A09] text-background';
    case 'HIGH':     return 'bg-orange-500 text-background';
    case 'MODERATE': return 'bg-yellow-400 text-foreground';
    default:         return 'bg-neutral-400 text-background';
  }
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Emergency() {
  const [dispatchForm, setDispatchForm] = useState({
    emergencyType: '',
    patientName: '',
    address: '',
    phone: '',
    ambulance: false,
    priority: 'CRITICAL',
  });
  const [dispatched, setDispatched] = useState(false);

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    setDispatched(true);
    setTimeout(() => setDispatched(false), 4000);
  };

  return (
    <div className="bg-background min-h-screen font-general text-foreground">

      {/* ── 1. EMERGENCY HERO BANNER ──────────────────────────────────────── */}
      <section className="bg-foreground text-background py-20 px-6 md:px-12 relative overflow-hidden border-b-4 border-[#C72A09]">
        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 4px)',
          }}
        />

        {/* Top bar */}
        <div className="max-w-[1400px] mx-auto flex items-center justify-between mb-10">
          <Link to="/" className="font-mono text-xs text-background/40 hover:text-[#31EF07] transition-colors uppercase tracking-widest">
            ← RedCherry / Emergency
          </Link>
          <div className="font-mono text-xs text-background/40 uppercase tracking-widest">
            SYS: ERU-04 / {new Date().toLocaleTimeString()}
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto">
          {/* 24/7 Active Indicator */}
          <motion.div
            className="flex items-center gap-3 mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="size-4 rounded-full bg-[#C72A09]"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span className="font-mono text-sm text-[#C72A09] uppercase tracking-[0.3em]">24/7 ACTIVE — EMERGENCY SERVICES ONLINE</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            className="font-clash font-bold text-6xl md:text-7xl lg:text-8xl leading-none uppercase text-background mb-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            EMERGENCY
            <br />
            <span className="text-[#C72A09]">RESPONSE</span>
            <br />
            UNIT
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="font-mono text-sm md:text-base text-background/50 uppercase tracking-[0.25em] mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            REDCHERRY HOSPITAL — TRAUMA &amp; CRITICAL CARE
          </motion.p>

          {/* Hotline */}
          <motion.div
            className="flex flex-col md:flex-row items-start md:items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="border-2 border-[#C72A09] p-4 md:p-6">
              <div className="font-mono text-xs text-background/40 mb-1 uppercase tracking-widest">Emergency Hotline</div>
              <div className="font-clash font-bold text-4xl md:text-5xl text-[#C72A09] tracking-tight">
                911-RC-MED
              </div>
            </div>
            <div className="border-2 border-background/20 p-4 md:p-6">
              <div className="font-mono text-xs text-background/40 mb-1 uppercase tracking-widest">Ambulance Dispatch</div>
              <div className="font-clash font-bold text-4xl md:text-5xl text-background tracking-tight">
                911-RC-AMB
              </div>
            </div>
            <div className="border-2 border-background/20 p-4 md:p-6">
              <div className="font-mono text-xs text-background/40 mb-1 uppercase tracking-widest">Trauma Unit Direct</div>
              <div className="font-clash font-bold text-4xl md:text-5xl text-[#31EF07] tracking-tight">
                911-RC-TRU
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ghost background text */}
        <div className="absolute bottom-0 right-0 pointer-events-none overflow-hidden">
          <span className="font-clash font-bold text-[12vw] text-background/5 leading-none uppercase select-none">
            EMERGENCY
          </span>
        </div>
      </section>

      {/* ── 2. ICU STATUS BOARD ───────────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="font-mono text-xs text-foreground/40 uppercase tracking-widest mb-2">
                [ SECTION 02 ]
              </div>
              <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase">
                ICU Status Board
              </h2>
            </div>
            <div className="hidden md:flex flex-col items-end gap-2 font-mono text-xs text-foreground/50">
              <div className="flex items-center gap-2"><span className="size-3 inline-block bg-[#C72A09]" /> OCCUPIED</div>
              <div className="flex items-center gap-2"><span className="size-3 inline-block bg-[#31EF07]" /> AVAILABLE</div>
              <div className="flex items-center gap-2"><span className="size-3 inline-block bg-yellow-400" /> RESERVED</div>
              <div className="flex items-center gap-2"><span className="size-3 inline-block bg-neutral-500" /> MAINTENANCE</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ICU_BEDS.map((bed, i) => (
              <motion.div
                key={bed.id}
                className="border-2 border-foreground p-5 flex flex-col gap-3 relative overflow-hidden bg-background"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                {/* Bed ID */}
                <div className="font-clash font-bold text-lg uppercase">{bed.id}</div>

                {/* Status badge */}
                <div className={`font-mono text-xs font-bold px-2 py-1 uppercase inline-block w-fit ${bedStatusStyle(bed.status)}`}>
                  {bed.status}
                </div>

                {/* Patient info */}
                {bed.patientCode ? (
                  <div className="mt-auto">
                    <div className="font-mono text-[10px] text-foreground/40 uppercase mb-1">Patient Code</div>
                    <div className="font-mono text-sm text-foreground font-bold">{bed.patientCode}</div>
                  </div>
                ) : (
                  <div className="mt-auto font-mono text-[10px] text-foreground/30 uppercase">—</div>
                )}

                {/* Occupied pulse overlay */}
                {bed.status === 'OCCUPIED' && (
                  <motion.div
                    className="absolute top-3 right-3 size-2 rounded-full bg-[#C72A09]"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Summary bar */}
          <div className="mt-6 border-2 border-foreground p-4 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-sm">
            <div><span className="text-foreground/40">OCCUPIED:</span> <span className="font-bold text-[#C72A09]">{ICU_BEDS.filter(b => b.status === 'OCCUPIED').length}</span></div>
            <div><span className="text-foreground/40">AVAILABLE:</span> <span className="font-bold text-[#31EF07]">{ICU_BEDS.filter(b => b.status === 'AVAILABLE').length}</span></div>
            <div><span className="text-foreground/40">RESERVED:</span> <span className="font-bold text-yellow-500">{ICU_BEDS.filter(b => b.status === 'RESERVED').length}</span></div>
            <div><span className="text-foreground/40">MAINTENANCE:</span> <span className="font-bold text-neutral-500">{ICU_BEDS.filter(b => b.status === 'MAINTENANCE').length}</span></div>
          </div>
        </div>
      </section>

      {/* ── 3. EMERGENCY DISPATCH PANEL ──────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 bg-foreground border-b-2 border-[#C72A09]">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-xs text-background/40 uppercase tracking-widest mb-2">
              [ SECTION 03 ]
            </div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase text-background">
              Emergency Dispatch
            </h2>
            <p className="font-mono text-sm text-background/40 mt-2 uppercase">
              Fill the form below to dispatch emergency personnel
            </p>
          </div>

          <form onSubmit={handleDispatch} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Emergency Type */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Emergency Type *
              </label>
              <div className="relative">
                <select
                  required
                  value={dispatchForm.emergencyType}
                  onChange={e => setDispatchForm(f => ({ ...f, emergencyType: e.target.value }))}
                  className="w-full bg-[#110908] border-2 border-background/20 text-background font-mono text-sm px-4 py-3 appearance-none focus:outline-none focus:border-[#C72A09] uppercase cursor-pointer"
                >
                  <option value="" disabled>SELECT TYPE</option>
                  <option value="cardiac">CARDIAC ARREST</option>
                  <option value="trauma">TRAUMA</option>
                  <option value="stroke">STROKE</option>
                  <option value="respiratory">RESPIRATORY</option>
                  <option value="burn">BURN</option>
                  <option value="overdose">OVERDOSE</option>
                  <option value="accident">ACCIDENT</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 size-4 text-background/40 pointer-events-none" />
              </div>
            </div>

            {/* Patient Name */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Patient Name *
              </label>
              <input
                required
                type="text"
                placeholder="FULL NAME"
                value={dispatchForm.patientName}
                onChange={e => setDispatchForm(f => ({ ...f, patientName: e.target.value }))}
                className="bg-[#110908] border-2 border-background/20 text-background font-mono text-sm px-4 py-3 focus:outline-none focus:border-[#C72A09] placeholder:text-background/20 uppercase"
              />
            </div>

            {/* Address */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Address / Location *
              </label>
              <input
                required
                type="text"
                placeholder="STREET ADDRESS OR LANDMARK"
                value={dispatchForm.address}
                onChange={e => setDispatchForm(f => ({ ...f, address: e.target.value }))}
                className="bg-[#110908] border-2 border-background/20 text-background font-mono text-sm px-4 py-3 focus:outline-none focus:border-[#C72A09] placeholder:text-background/20 uppercase"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Contact Phone *
              </label>
              <input
                required
                type="tel"
                placeholder="+1 (000) 000-0000"
                value={dispatchForm.phone}
                onChange={e => setDispatchForm(f => ({ ...f, phone: e.target.value }))}
                className="bg-[#110908] border-2 border-background/20 text-background font-mono text-sm px-4 py-3 focus:outline-none focus:border-[#C72A09] placeholder:text-background/20"
              />
            </div>

            {/* Ambulance Toggle */}
            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Ambulance Request
              </label>
              <div className="flex gap-0 border-2 border-background/20 w-fit">
                {[true, false].map(val => (
                  <button
                    type="button"
                    key={String(val)}
                    onClick={() => setDispatchForm(f => ({ ...f, ambulance: val }))}
                    className={`font-mono text-sm px-8 py-3 uppercase font-bold transition-colors ${
                      dispatchForm.ambulance === val
                        ? 'bg-[#C72A09] text-background'
                        : 'bg-transparent text-background/40 hover:text-background'
                    }`}
                  >
                    {val ? 'YES' : 'NO'}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority */}
            <div className="flex flex-col gap-3">
              <label className="font-mono text-xs text-background/50 uppercase tracking-widest">
                Priority Level
              </label>
              <div className="flex gap-0 border-2 border-background/20 w-fit">
                {['CRITICAL', 'HIGH', 'MODERATE'].map(p => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setDispatchForm(f => ({ ...f, priority: p }))}
                    className={`font-mono text-sm px-5 py-3 uppercase font-bold transition-colors ${
                      dispatchForm.priority === p
                        ? p === 'CRITICAL'
                          ? 'bg-[#C72A09] text-background'
                          : p === 'HIGH'
                          ? 'bg-orange-500 text-background'
                          : 'bg-yellow-400 text-foreground'
                        : 'bg-transparent text-background/40 hover:text-background'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Dispatch Button — full width */}
            <div className="md:col-span-2 flex flex-col md:flex-row items-start md:items-center gap-4 mt-4">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#C72A09] text-background font-clash font-bold text-xl md:text-2xl uppercase px-12 py-5 border-2 border-[#C72A09] hover:bg-background hover:text-[#C72A09] transition-colors flex items-center gap-3"
              >
                <Siren className="size-6" />
                DISPATCH EMERGENCY
              </motion.button>
              <div className="font-mono text-sm text-background/40 flex items-center gap-2">
                <Phone className="size-4" />
                Or call <span className="text-[#C72A09] font-bold">911-RC-MED</span> for immediate assistance
              </div>
            </div>

            {/* Success feedback */}
            <AnimatePresence>
              {dispatched && (
                <motion.div
                  className="md:col-span-2 border-2 border-[#31EF07] bg-[#31EF07]/10 p-4 font-mono text-sm text-[#31EF07] flex items-center gap-3"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <Zap className="size-5" />
                  EMERGENCY DISPATCHED — TEAM NOTIFIED. STAY ON THE LINE.
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </section>

      {/* ── 4. AMBULANCE FLEET TRACKER ───────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-xs text-foreground/40 uppercase tracking-widest mb-2">
              [ SECTION 04 ]
            </div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase">
              Ambulance Fleet
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {AMBULANCES.map((amb, i) => (
              <motion.div
                key={amb.id}
                className="border-2 border-foreground p-5 flex flex-col gap-4 relative"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {/* Header row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Ambulance className="size-5 text-foreground/60" />
                    <span className="font-clash font-bold text-xl uppercase">{amb.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(amb.status === 'DISPATCHED' || amb.status === 'EN ROUTE') && (
                      <motion.div
                        className="size-3 rounded-full bg-[#C72A09]"
                        animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                    )}
                    <span className={`font-mono text-xs font-bold px-2 py-1 uppercase ${ambStatusStyle(amb.status)}`}>
                      {amb.status}
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 font-mono text-sm text-foreground/60">
                  <MapPin className="size-4 text-foreground/40" />
                  {amb.location}
                </div>

                {/* ETA & Crew */}
                <div className="grid grid-cols-2 gap-3 border-t-2 border-foreground/10 pt-4">
                  <div>
                    <div className="font-mono text-[10px] text-foreground/40 uppercase mb-1">ETA</div>
                    <div className="font-mono text-sm font-bold">
                      {amb.eta ?? <span className="text-foreground/30">—</span>}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-foreground/40 uppercase mb-1">Crew</div>
                    <div className="font-mono text-sm font-bold">{amb.crew}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. TRAUMA RESPONSE TEAM ──────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 bg-foreground border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-xs text-background/40 uppercase tracking-widest mb-2">
              [ SECTION 05 ]
            </div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase text-background">
              Trauma Response Team
            </h2>
            <p className="font-mono text-sm text-background/40 mt-2 uppercase">On-duty personnel — current shift</p>
          </div>

          {/* Table */}
          <div className="border-2 border-background/20 overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b-2 border-background/20">
                  {['Name', 'Role', 'Status', 'Ext.'].map(h => (
                    <th key={h} className="font-mono text-xs text-background/40 uppercase tracking-widest text-left px-5 py-4">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TRAUMA_TEAM.map((member, i) => (
                  <motion.tr
                    key={member.name}
                    className="border-b border-background/10 hover:bg-background/5 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <User className="size-4 text-background/30" />
                        <span className="font-mono text-sm text-background font-bold">{member.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-mono text-sm text-background/60">{member.role}</td>
                    <td className="px-5 py-4">
                      <span className={`font-mono text-xs px-2 py-1 font-bold uppercase ${
                        member.status === 'ON DUTY'
                          ? 'bg-[#31EF07] text-foreground'
                          : member.status === 'ON CALL'
                          ? 'bg-yellow-400 text-foreground'
                          : 'bg-[#C72A09] text-background'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 font-mono text-sm text-background/60">
                        <Phone className="size-4 text-background/30" />
                        {member.ext}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 6. ACTIVE EMERGENCY CASES ────────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-xs text-foreground/40 uppercase tracking-widest mb-2">
              [ SECTION 06 ]
            </div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase">
              Active Emergency Cases
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {ACTIVE_CASES.map((c, i) => (
              <motion.div
                key={c.caseId}
                className={`border-2 p-6 flex flex-col md:flex-row md:items-center gap-4 relative overflow-hidden ${
                  c.priority === 'CRITICAL' ? 'border-[#C72A09]' : 'border-foreground'
                }`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                {/* Critical blinking left bar */}
                {c.priority === 'CRITICAL' && (
                  <motion.div
                    className="absolute left-0 top-0 bottom-0 w-1 bg-[#C72A09]"
                    animate={{ opacity: [1, 0.2, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  />
                )}

                <div className="flex items-center gap-4 flex-1">
                  {/* Priority badge */}
                  <div className={`font-mono text-xs font-bold px-3 py-2 uppercase min-w-[90px] text-center ${priorityStyle(c.priority)}`}>
                    {c.priority === 'CRITICAL' ? (
                      <motion.span
                        animate={{ opacity: [1, 0.5, 1] }}
                        transition={{ duration: 0.7, repeat: Infinity }}
                        className="block"
                      >
                        {c.priority}
                      </motion.span>
                    ) : (
                      c.priority
                    )}
                  </div>

                  {/* Case info */}
                  <div className="flex flex-col gap-1">
                    <div className="font-clash font-bold text-lg uppercase">{c.caseId}</div>
                    <div className="font-mono text-xs text-foreground/50">
                      Patient: <span className="text-foreground font-bold">{c.patientId}</span>
                    </div>
                  </div>
                </div>

                {/* Condition */}
                <div className="flex-1 flex items-center gap-2">
                  <HeartPulse className="size-5 text-[#C72A09] shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] text-foreground/40 uppercase">Condition</div>
                    <div className="font-mono text-sm font-bold">{c.condition}</div>
                  </div>
                </div>

                {/* Team */}
                <div className="flex-1 flex items-center gap-2">
                  <Shield className="size-5 text-foreground/40 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] text-foreground/40 uppercase">Assigned Team</div>
                    <div className="font-mono text-sm font-bold">{c.team}</div>
                  </div>
                </div>

                {/* Elapsed */}
                <div className="flex items-center gap-2">
                  <Clock className="size-5 text-foreground/40 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] text-foreground/40 uppercase">Elapsed</div>
                    <div className="font-mono text-base font-bold text-[#C72A09]">{c.elapsed}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. BLOOD BANK QUICK STATUS ───────────────────────────────────── */}
      <section className="py-16 px-6 md:px-12 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-xs text-foreground/40 uppercase tracking-widest mb-2">
              [ SECTION 07 ]
            </div>
            <h2 className="font-clash font-bold text-4xl md:text-5xl uppercase">
              Blood Bank Status
            </h2>
            <p className="font-mono text-sm text-foreground/40 mt-2 uppercase">Real-time unit availability</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {BLOOD_BANK.map((blood, i) => {
              const { bar, text } = bloodLevelStyle(blood.level);
              const pct = Math.round((blood.units / blood.max) * 100);
              return (
                <motion.div
                  key={blood.type}
                  className="border-2 border-foreground p-4 flex flex-col gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  {/* Blood type */}
                  <div className="font-clash font-bold text-3xl text-foreground">{blood.type}</div>

                  {/* Vertical bar */}
                  <div className="w-full h-24 bg-foreground/10 border border-foreground/20 relative overflow-hidden flex flex-col justify-end">
                    <motion.div
                      className={`w-full ${bar}`}
                      initial={{ height: 0 }}
                      animate={{ height: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.06 + 0.3, ease: 'easeOut' }}
                    />
                  </div>

                  {/* Units */}
                  <div className="font-mono text-sm font-bold">{blood.units} units</div>

                  {/* Level badge */}
                  <div className={`font-mono text-[10px] font-bold uppercase ${text}`}>
                    {blood.level}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Critical warning */}
          <motion.div
            className="mt-6 border-2 border-[#C72A09] p-4 flex items-center gap-4"
            animate={{ borderColor: ['#C72A09', '#610E02', '#C72A09'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <AlertTriangle className="size-6 text-[#C72A09] shrink-0" />
            <div>
              <div className="font-mono text-xs text-foreground/50 uppercase">Critical Supply Alert</div>
              <div className="font-mono text-sm font-bold">
                <span className="text-[#C72A09]">AB-</span> blood type is critically low (3 units). Donor recruitment recommended immediately.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── QUICK ACTION STRIP ───────────────────────────────────────────── */}
      <section className="py-10 px-6 md:px-12 bg-[#C72A09] border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              <Radio className="size-8 text-background" />
            </motion.div>
            <div>
              <div className="font-clash font-bold text-2xl text-background uppercase">All Emergency Lines Open</div>
              <div className="font-mono text-xs text-background/60 uppercase">24/7 Trauma Response Active</div>
            </div>
          </div>
          <div className="flex gap-4">
            <a
              href="tel:911"
              className="font-clash font-bold text-lg uppercase px-8 py-4 bg-background text-[#C72A09] border-2 border-background hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
            >
              CALL 911-RC-MED
            </a>
            <Link
              to="/appointments"
              className="font-clash font-bold text-lg uppercase px-8 py-4 bg-transparent text-background border-2 border-background hover:bg-background hover:text-[#C72A09] transition-colors"
            >
              BOOK VISIT
            </Link>
          </div>
        </div>
      </section>

      {/* ── ACTIVITY LOG TICKER ──────────────────────────────────────────── */}
      <section className="bg-foreground py-3 px-0 overflow-hidden border-b-2 border-foreground">
        <div className="flex items-center gap-3 px-6 mb-1">
          <Activity className="size-4 text-[#31EF07]" />
          <span className="font-mono text-[10px] text-background/30 uppercase tracking-widest">Live System Log</span>
        </div>
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-12 whitespace-nowrap font-mono text-xs text-background/40 px-6"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          >
            {[
              '[ 03:01:12 ] CASE-ERU-0091 STATUS: ACTIVE — CARDIAC TEAM ENGAGED',
              '[ 03:00:55 ] RC-AMB-001 DISPATCHED TO MIDTOWN AVE',
              '[ 02:59:30 ] ICU BED-03 PATIENT RC-PAT-3374 VITALS STABLE',
              '[ 02:58:17 ] BLOOD BANK ALERT: AB- CRITICALLY LOW',
              '[ 02:57:40 ] RC-AMB-006 EN ROUTE HARBOR DISTRICT — ETA 12 MIN',
              '[ 02:56:05 ] TRAUMA TEAM SHIFT CHANGE COMPLETE',
              '[ 03:01:12 ] CASE-ERU-0091 STATUS: ACTIVE — CARDIAC TEAM ENGAGED',
              '[ 03:00:55 ] RC-AMB-001 DISPATCHED TO MIDTOWN AVE',
              '[ 02:59:30 ] ICU BED-03 PATIENT RC-PAT-3374 VITALS STABLE',
              '[ 02:58:17 ] BLOOD BANK ALERT: AB- CRITICALLY LOW',
              '[ 02:57:40 ] RC-AMB-006 EN ROUTE HARBOR DISTRICT — ETA 12 MIN',
              '[ 02:56:05 ] TRAUMA TEAM SHIFT CHANGE COMPLETE',
            ].join('   ·   ')}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
