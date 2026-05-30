'use client';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  FileText,
  FlaskConical,
  Scan,
  AlertTriangle,
  Settings,
  LogOut,
  ChevronDown,
  ChevronUp,
  Eye,
  ClipboardPlus,
  TestTube2,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import Footer from '../components/Footer';

// ─── Types ────────────────────────────────────────────────────────────────────

type PatientStatus = 'WAITING' | 'IN PROGRESS' | 'DONE';

interface PatientQueue {
  queueNo: number;
  name: string;
  patientId: string;
  condition: string;
  waitTime: string;
  status: PatientStatus;
}

interface Appointment {
  time: string;
  patient: string;
  patientId: string;
  type: string;
  duration: string;
  room: string;
}

interface RecentPatient {
  name: string;
  id: string;
  lastVisit: string;
  diagnosis: string;
  initials: string;
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const patientQueue: PatientQueue[] = [
  { queueNo: 1, name: 'Arjun Mehta',     patientId: 'RC-2024-0441', condition: 'Chest Pain',        waitTime: '45 min', status: 'DONE' },
  { queueNo: 2, name: 'Sunita Rao',      patientId: 'RC-2024-0552', condition: 'Hypertension',      waitTime: '30 min', status: 'DONE' },
  { queueNo: 3, name: 'Kiran Desai',     patientId: 'RC-2024-0663', condition: 'Palpitations',      waitTime: '12 min', status: 'IN PROGRESS' },
  { queueNo: 4, name: 'Meera Joshi',     patientId: 'RC-2024-0774', condition: 'Post-op Checkup',   waitTime: '18 min', status: 'WAITING' },
  { queueNo: 5, name: 'Vikram Nair',     patientId: 'RC-2024-0885', condition: 'Shortness of Breath', waitTime: '25 min', status: 'WAITING' },
  { queueNo: 6, name: 'Ananya Pillai',   patientId: 'RC-2024-0996', condition: 'Angina Screening',  waitTime: '33 min', status: 'WAITING' },
];

const appointments: Appointment[] = [
  { time: '09:00', patient: 'Arjun Mehta',   patientId: 'RC-2024-0441', type: 'Follow-Up',       duration: '20 min', room: 'OPD-3' },
  { time: '10:00', patient: 'Sunita Rao',     patientId: 'RC-2024-0552', type: 'Consultation',    duration: '30 min', room: 'OPD-3' },
  { time: '11:30', patient: 'Kiran Desai',    patientId: 'RC-2024-0663', type: 'ECG Review',      duration: '20 min', room: 'OPD-3' },
  { time: '13:00', patient: '— LUNCH BREAK —', patientId: '',             type: '',                duration: '60 min', room: '' },
  { time: '14:00', patient: 'Meera Joshi',    patientId: 'RC-2024-0774', type: 'Post-op Review',  duration: '30 min', room: 'OPD-3' },
  { time: '15:30', patient: 'Vikram Nair',    patientId: 'RC-2024-0885', type: 'Stress Test',     duration: '45 min', room: 'CATH-1' },
  { time: '17:00', patient: 'Ananya Pillai',  patientId: 'RC-2024-0996', type: 'Consultation',    duration: '30 min', room: 'OPD-3' },
];

const recentPatients: RecentPatient[] = [
  { name: 'Rohan Kapoor',  id: 'RC-2024-0312', lastVisit: '22 May 2026', diagnosis: 'Atrial Fibrillation',    initials: 'RK' },
  { name: 'Divya Singh',   id: 'RC-2024-0229', lastVisit: '19 May 2026', diagnosis: 'Hypertensive Heart Disease', initials: 'DS' },
  { name: 'Suresh Patil',  id: 'RC-2024-0187', lastVisit: '15 May 2026', diagnosis: 'Coronary Artery Disease',  initials: 'SP' },
];

const navItems = [
  { label: 'Dashboard',       icon: LayoutDashboard, href: '/doctor' },
  { label: 'Patient Queue',   icon: Users,           href: '/doctor/queue' },
  { label: 'My Schedule',     icon: CalendarDays,    href: '/doctor/schedule' },
  { label: 'EMR Access',      icon: FileText,        href: '/doctor/emr' },
  { label: 'Lab Requests',    icon: FlaskConical,    href: '/doctor/lab' },
  { label: 'Radiology',       icon: Scan,            href: '/doctor/radiology' },
  { label: 'Emergency Alerts',icon: AlertTriangle,   href: '/doctor/emergency' },
  { label: 'Settings',        icon: Settings,        href: '/doctor/settings' },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: PatientStatus }) {
  const base = 'px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest border';
  if (status === 'WAITING')     return <span className={`${base} bg-yellow-300 text-yellow-900 border-yellow-600`}>WAITING</span>;
  if (status === 'IN PROGRESS') return <span className={`${base} bg-[#31EF07] text-foreground border-foreground`}>IN PROGRESS</span>;
  return <span className={`${base} bg-transparent text-foreground border-foreground`}>DONE</span>;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [labOpen, setLabOpen] = useState(false);
  const [labForm, setLabForm] = useState({
    patientId: '',
    testType: 'Blood Work',
    urgency: 'Routine',
    notes: '',
  });

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  }).toUpperCase();

  const stats = [
    { label: 'PATIENTS TODAY', value: '18', icon: Users,        color: 'border-foreground' },
    { label: 'PENDING',        value: '5',  icon: Clock,        color: 'border-yellow-500' },
    { label: 'COMPLETED',      value: '12', icon: CheckCircle2, color: 'border-[#31EF07]'  },
    { label: 'EMERGENCY',      value: '1',  icon: AlertCircle,  color: 'border-primary'     },
  ];

  function handleLabSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert(`Lab request submitted for Patient ${labForm.patientId || '—'}`);
    setLabForm({ patientId: '', testType: 'Blood Work', urgency: 'Routine', notes: '' });
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <div className="flex flex-1">

        {/* ── SIDEBAR ────────────────────────────────────────────────────── */}
        <aside className="w-[280px] min-h-screen bg-foreground text-background flex flex-col flex-shrink-0 sticky top-0 self-start h-screen overflow-y-auto">

          {/* Brand */}
          <div className="px-6 pt-6 pb-4 border-b border-background/20">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-clash text-xl text-primary tracking-tight">RED</span>
              <span className="font-clash text-xl text-background tracking-tight">CHERRY</span>
            </Link>
            <p className="font-mono text-[10px] text-background/50 mt-0.5 tracking-widest">HOSPITAL MANAGEMENT</p>
          </div>

          {/* Doctor Profile */}
          <div className="px-6 py-5 border-b border-background/20">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary flex items-center justify-center flex-shrink-0 border border-background/30">
                <span className="font-clash text-background text-sm font-bold">PS</span>
              </div>
              <div className="min-w-0">
                <p className="font-clash text-background text-sm leading-tight truncate">Dr. Priya Sharma</p>
                <p className="font-mono text-[10px] text-background/60 tracking-widest mt-0.5">DEPT-CARD-001</p>
                <p className="font-mono text-[10px] text-[#31EF07] tracking-widest">CARDIOLOGY</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 py-4 px-3">
            <ul className="space-y-0.5">
              {navItems.map(({ label, icon: Icon, href }) => {
                const active = activeNav === label;
                return (
                  <li key={label}>
                    <Link
                      to={href}
                      onClick={() => setActiveNav(label)}
                      className={`flex items-center gap-3 px-3 py-2.5 font-mono text-[11px] tracking-widest transition-colors border
                        ${active
                          ? 'bg-primary text-background border-primary'
                          : 'text-background/70 border-transparent hover:bg-background/10 hover:text-background hover:border-background/20'
                        }`}
                    >
                      <Icon size={15} className="flex-shrink-0" />
                      {label.toUpperCase()}
                      {label === 'Emergency Alerts' && (
                        <span className="ml-auto bg-primary text-background font-clash text-[10px] px-1.5 py-0.5 leading-none">1</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Logout */}
          <div className="px-3 pb-6 border-t border-background/20 pt-4">
            <button
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-3 px-3 py-2.5 font-mono text-[11px] tracking-widest text-background/70 border border-transparent hover:bg-background/10 hover:text-background hover:border-background/20 transition-colors"
            >
              <LogOut size={15} />
              LOGOUT
            </button>
          </div>
        </aside>

        {/* ── MAIN CONTENT ───────────────────────────────────────────────── */}
        <main className="flex-1 overflow-auto">

          {/* ── HEADER ── */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="px-8 pt-8 pb-6 border-b border-foreground/20 bg-background"
          >
            <h1 className="font-clash text-4xl lg:text-5xl text-foreground leading-none tracking-tight">
              GOOD MORNING,{' '}
              <span className="text-primary">DR. SHARMA</span>
            </h1>
            <p className="font-mono text-xs text-foreground/50 tracking-widest mt-2">{today}</p>
          </motion.div>

          <div className="px-8 py-8 space-y-10">

            {/* ── EMERGENCY ALERT ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="border-2 border-primary bg-primary/5 p-4 flex items-start gap-4"
            >
              <AlertCircle size={22} className="text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-clash text-primary text-sm tracking-widest">⚠ EMERGENCY ALERT — ACTIVE</p>
                <p className="font-mono text-xs text-foreground mt-1">
                  <strong>CRITICAL:</strong> Patient RC-2024-0891 — Cardiac Event — ICU Required
                </p>
                <p className="font-mono text-[10px] text-foreground/50 mt-1 tracking-widest">REPORTED: 02:34 AM · WARD-B · RESPONSE TEAM NOTIFIED</p>
              </div>
              <button className="ml-auto flex-shrink-0 font-mono text-[10px] tracking-widest border border-primary text-primary px-3 py-1.5 hover:bg-primary hover:text-background transition-colors">
                ACKNOWLEDGE
              </button>
            </motion.div>

            {/* ── STATS ROW ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {stats.map(({ label, value, icon: Icon, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 + i * 0.07 }}
                  className={`border-2 ${color} bg-background p-5 flex flex-col gap-2`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[10px] tracking-widest text-foreground/60">{label}</p>
                    <Icon size={16} className="text-foreground/40" />
                  </div>
                  <p className="font-clash text-5xl text-foreground leading-none">{value}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* ── PATIENT QUEUE ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-clash text-2xl tracking-tight">PATIENT QUEUE</h2>
                <span className="font-mono text-[10px] tracking-widest text-foreground/50 border border-foreground/30 px-2 py-1">
                  {patientQueue.length} PATIENTS
                </span>
              </div>

              <div className="border border-foreground overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-foreground text-background">
                    <tr>
                      {['QUEUE NO', 'PATIENT NAME', 'PATIENT ID', 'CONDITION', 'WAIT TIME', 'STATUS', 'ACTION'].map((h) => (
                        <th key={h} className="font-mono text-[10px] tracking-widest text-left px-4 py-3 border-r border-background/20 last:border-r-0">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {patientQueue.map((p, i) => (
                      <motion.tr
                        key={p.patientId}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: 0.3 + i * 0.05 }}
                        className={`border-b border-foreground/10 last:border-b-0 hover:bg-foreground/5 transition-colors ${p.status === 'IN PROGRESS' ? 'bg-[#31EF07]/5' : ''}`}
                      >
                        <td className="px-4 py-3 font-mono text-xs text-foreground/50">#{String(p.queueNo).padStart(2, '0')}</td>
                        <td className="px-4 py-3 font-general text-sm font-medium">{p.name}</td>
                        <td className="px-4 py-3 font-mono text-[11px] text-foreground/60">{p.patientId}</td>
                        <td className="px-4 py-3 font-general text-sm">{p.condition}</td>
                        <td className="px-4 py-3 font-mono text-xs text-foreground/60">{p.waitTime}</td>
                        <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                        <td className="px-4 py-3">
                          <button className="font-mono text-[10px] tracking-widest border border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors flex items-center gap-1.5">
                            <Eye size={11} />
                            VIEW EMR
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>

            {/* ── TODAY'S SCHEDULE ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.35 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-clash text-2xl tracking-tight">TODAY'S SCHEDULE</h2>
                <span className="font-mono text-[10px] tracking-widest text-foreground/50 border border-foreground/30 px-2 py-1">09:00 – 17:30</span>
              </div>

              <div className="border border-foreground">
                {appointments.map((appt, i) => {
                  const isBreak = appt.patient.includes('LUNCH');
                  return (
                    <motion.div
                      key={`${appt.time}-${i}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: 0.4 + i * 0.06 }}
                      className={`flex items-stretch border-b border-foreground/10 last:border-b-0
                        ${isBreak ? 'bg-foreground/5' : 'hover:bg-[#31EF07]/5 transition-colors'}`}
                    >
                      {/* Time column */}
                      <div className="w-20 flex-shrink-0 border-r border-foreground/15 px-3 py-4 flex items-center">
                        <span className="font-mono text-xs text-foreground/60">{appt.time}</span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 px-4 py-4 flex items-center justify-between gap-4">
                        {isBreak ? (
                          <span className="font-mono text-xs tracking-widest text-foreground/40 italic">{appt.patient}</span>
                        ) : (
                          <>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-foreground/10 border border-foreground/20 flex items-center justify-center flex-shrink-0">
                                <span className="font-clash text-[10px] text-foreground/70">
                                  {appt.patient.split(' ').map(w => w[0]).join('').slice(0, 2)}
                                </span>
                              </div>
                              <div>
                                <p className="font-general text-sm font-medium">{appt.patient}</p>
                                <p className="font-mono text-[10px] text-foreground/50 tracking-widest">{appt.patientId}</p>
                              </div>
                            </div>
                            <div className="hidden md:flex items-center gap-6">
                              <div>
                                <p className="font-mono text-[9px] tracking-widest text-foreground/40">TYPE</p>
                                <p className="font-mono text-xs text-foreground">{appt.type}</p>
                              </div>
                              <div>
                                <p className="font-mono text-[9px] tracking-widest text-foreground/40">DURATION</p>
                                <p className="font-mono text-xs text-foreground">{appt.duration}</p>
                              </div>
                              <div>
                                <p className="font-mono text-[9px] tracking-widest text-foreground/40">ROOM</p>
                                <p className="font-mono text-xs text-foreground">{appt.room}</p>
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Status stripe */}
                      {!isBreak && (
                        <div className="w-1.5 flex-shrink-0 bg-[#31EF07]" />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            {/* ── EMR QUICK ACCESS ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-clash text-2xl tracking-tight">EMR QUICK ACCESS</h2>
                <Link
                  to="/doctor/emr"
                  className="font-mono text-[10px] tracking-widest border border-foreground px-3 py-1.5 hover:bg-foreground hover:text-background transition-colors"
                >
                  VIEW ALL RECORDS →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recentPatients.map((patient, i) => (
                  <motion.div
                    key={patient.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
                    className="border border-foreground p-5 flex flex-col gap-4 hover:shadow-[4px_4px_0px_#1B0E0D] transition-shadow"
                  >
                    {/* Patient info */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-foreground flex items-center justify-center flex-shrink-0">
                        <span className="font-clash text-background text-xs">{patient.initials}</span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-general text-sm font-semibold truncate">{patient.name}</p>
                        <p className="font-mono text-[10px] text-foreground/50 tracking-widest">{patient.id}</p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex gap-2">
                        <span className="font-mono text-[9px] tracking-widest text-foreground/40 w-20 flex-shrink-0">LAST VISIT</span>
                        <span className="font-mono text-[11px] text-foreground">{patient.lastVisit}</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="font-mono text-[9px] tracking-widest text-foreground/40 w-20 flex-shrink-0">DIAGNOSIS</span>
                        <span className="font-mono text-[11px] text-foreground leading-snug">{patient.diagnosis}</span>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col gap-2 mt-auto pt-2 border-t border-foreground/15">
                      <button className="w-full flex items-center justify-center gap-2 font-mono text-[10px] tracking-widest border border-foreground py-2 hover:bg-foreground hover:text-background transition-colors">
                        <Eye size={11} /> VIEW RECORDS
                      </button>
                      <button className="w-full flex items-center justify-center gap-2 font-mono text-[10px] tracking-widest border border-[#31EF07] text-foreground py-2 hover:bg-[#31EF07] hover:text-foreground transition-colors">
                        <ClipboardPlus size={11} /> WRITE PRESCRIPTION
                      </button>
                      <button className="w-full flex items-center justify-center gap-2 font-mono text-[10px] tracking-widest border border-foreground/40 text-foreground/70 py-2 hover:bg-foreground/10 transition-colors">
                        <TestTube2 size={11} /> REQUEST LAB
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* ── LAB REQUEST FORM (Collapsible) ── */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.55 }}
            >
              {/* Collapsible header */}
              <button
                onClick={() => setLabOpen(!labOpen)}
                className="w-full flex items-center justify-between border border-foreground px-5 py-4 hover:bg-foreground/5 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <FlaskConical size={18} className="text-foreground" />
                  <span className="font-clash text-xl tracking-tight">LAB REQUEST FORM</span>
                </div>
                <div className="flex items-center gap-2">
                  {!labOpen && (
                    <span className="font-mono text-[10px] tracking-widest text-foreground/50">CLICK TO EXPAND</span>
                  )}
                  {labOpen
                    ? <ChevronUp size={18} className="text-foreground" />
                    : <ChevronDown size={18} className="text-foreground" />
                  }
                </div>
              </button>

              {/* Form body */}
              <AnimatePresence>
                {labOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden border-x border-b border-foreground"
                  >
                    <form onSubmit={handleLabSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">

                      {/* Patient ID */}
                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[10px] tracking-widest text-foreground/60">PATIENT ID *</label>
                        <input
                          type="text"
                          placeholder="RC-2024-XXXX"
                          value={labForm.patientId}
                          onChange={e => setLabForm(f => ({ ...f, patientId: e.target.value }))}
                          required
                          className="border border-foreground bg-background px-3 py-2.5 font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-foreground/30"
                        />
                      </div>

                      {/* Test Type */}
                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[10px] tracking-widest text-foreground/60">TEST TYPE *</label>
                        <select
                          value={labForm.testType}
                          onChange={e => setLabForm(f => ({ ...f, testType: e.target.value }))}
                          className="border border-foreground bg-background px-3 py-2.5 font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
                        >
                          {['Blood Work', 'X-Ray', 'MRI', 'ECG', 'Urine Culture'].map(t => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      {/* Urgency */}
                      <div className="flex flex-col gap-1.5">
                        <label className="font-mono text-[10px] tracking-widest text-foreground/60">URGENCY *</label>
                        <div className="flex gap-0">
                          {['Routine', 'Urgent', 'STAT'].map(u => (
                            <button
                              key={u}
                              type="button"
                              onClick={() => setLabForm(f => ({ ...f, urgency: u }))}
                              className={`flex-1 py-2.5 font-mono text-[11px] tracking-widest border transition-colors
                                ${labForm.urgency === u
                                  ? u === 'STAT'
                                    ? 'bg-primary text-background border-primary'
                                    : u === 'Urgent'
                                      ? 'bg-yellow-400 text-foreground border-yellow-600'
                                      : 'bg-foreground text-background border-foreground'
                                  : 'bg-background text-foreground/60 border-foreground/30 hover:bg-foreground/5'
                                }`}
                            >
                              {u.toUpperCase()}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Notes */}
                      <div className="flex flex-col gap-1.5 md:col-span-2">
                        <label className="font-mono text-[10px] tracking-widest text-foreground/60">CLINICAL NOTES</label>
                        <textarea
                          rows={3}
                          placeholder="Additional notes for the lab technician..."
                          value={labForm.notes}
                          onChange={e => setLabForm(f => ({ ...f, notes: e.target.value }))}
                          className="border border-foreground bg-background px-3 py-2.5 font-mono text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none placeholder:text-foreground/30"
                        />
                      </div>

                      {/* Submit */}
                      <div className="md:col-span-2 flex gap-3">
                        <button
                          type="submit"
                          className="flex items-center gap-2 bg-[#31EF07] text-foreground font-mono text-[11px] tracking-widest px-6 py-3 border border-foreground hover:bg-[#22c405] transition-colors font-bold"
                        >
                          <FlaskConical size={14} />
                          SUBMIT LAB REQUEST
                        </button>
                        <button
                          type="button"
                          onClick={() => setLabForm({ patientId: '', testType: 'Blood Work', urgency: 'Routine', notes: '' })}
                          className="font-mono text-[11px] tracking-widest px-6 py-3 border border-foreground/40 text-foreground/60 hover:bg-foreground/5 transition-colors"
                        >
                          CLEAR
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.section>

          </div>{/* end px-8 py-8 */}

          <Footer />
        </main>
      </div>
    </div>
  );
}
