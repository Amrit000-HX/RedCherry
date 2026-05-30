'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users,
  DollarSign,
  BedDouble,
  UserCheck,
  AlertTriangle,
  Activity,
  Siren,
  Droplets,
  Truck,
  Wind,
  Clock,
  ShieldAlert,
  Stethoscope,
  FlaskConical,
  Pill,
  Baby,
  Brain,
  Radiation,
  HeartPulse,
  Scissors,
} from 'lucide-react';
import { Link } from 'react-router';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import Footer from '../components/Footer';

// ─── Data ────────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    label: 'Total Patients Today',
    value: '312',
    icon: Users,
    unit: '',
    color: 'text-foreground',
  },
  {
    label: 'Revenue Today',
    value: '$48,250',
    icon: DollarSign,
    unit: '',
    color: 'text-primary',
  },
  {
    label: 'Bed Occupancy',
    value: '78',
    icon: BedDouble,
    unit: '%',
    color: 'text-foreground',
  },
  {
    label: 'Active Staff',
    value: '124',
    icon: UserCheck,
    unit: '',
    color: 'text-foreground',
  },
  {
    label: 'Emergency Cases',
    value: '7',
    icon: AlertTriangle,
    unit: '',
    color: 'text-primary',
  },
  {
    label: 'ICU Available',
    value: '4',
    icon: Activity,
    unit: ' beds',
    color: 'text-foreground',
  },
];

const admissionData = [
  { dept: 'Cardiology', patients: 45 },
  { dept: 'Surgery', patients: 38 },
  { dept: 'ICU', patients: 22 },
  { dept: 'Radiology', patients: 56 },
  { dept: 'Emergency', patients: 89 },
  { dept: 'Pediatrics', patients: 34 },
  { dept: 'Neurology', patients: 28 },
];

const revenueData = [
  { day: 'Mon', revenue: 32000 },
  { day: 'Tue', revenue: 37500 },
  { day: 'Wed', revenue: 35200 },
  { day: 'Thu', revenue: 41800 },
  { day: 'Fri', revenue: 44600 },
  { day: 'Sat', revenue: 48200 },
  { day: 'Sun', revenue: 51000 },
];

const departments = [
  {
    name: 'Emergency',
    icon: Siren,
    head: 'Dr. R. Hawkins',
    capacity: 30,
    used: 28,
    status: 'CRITICAL',
    staff: 18,
  },
  {
    name: 'Cardiology',
    icon: HeartPulse,
    head: 'Dr. A. Sharma',
    capacity: 50,
    used: 38,
    status: 'OPERATIONAL',
    staff: 22,
  },
  {
    name: 'ICU',
    icon: Activity,
    head: 'Dr. M. Osei',
    capacity: 20,
    used: 16,
    status: 'CRITICAL',
    staff: 30,
  },
  {
    name: 'Surgery',
    icon: Scissors,
    head: 'Dr. P. Liu',
    capacity: 25,
    used: 12,
    status: 'OPERATIONAL',
    staff: 14,
  },
  {
    name: 'Radiology',
    icon: Radiation,
    head: 'Dr. S. Nair',
    capacity: 15,
    used: 9,
    status: 'OPERATIONAL',
    staff: 10,
  },
  {
    name: 'Pharmacy',
    icon: Pill,
    head: 'Dr. K. Benz',
    capacity: 0,
    used: 0,
    status: 'OPERATIONAL',
    staff: 8,
  },
  {
    name: 'Laboratory',
    icon: FlaskConical,
    head: 'Dr. F. Torres',
    capacity: 0,
    used: 0,
    status: 'OPERATIONAL',
    staff: 12,
  },
  {
    name: 'Pediatrics',
    icon: Baby,
    head: 'Dr. L. Chen',
    capacity: 40,
    used: 27,
    status: 'OPERATIONAL',
    staff: 16,
  },
];

const staffList = [
  { name: 'Dr. R. Hawkins', role: 'Chief of Emergency', dept: 'Emergency', shift: 'Morning 06:00–14:00', status: 'ON DUTY' },
  { name: 'Nurse Priya K.', role: 'Senior Nurse', dept: 'ICU', shift: 'Morning 06:00–14:00', status: 'ON DUTY' },
  { name: 'Dr. A. Sharma', role: 'Cardiologist', dept: 'Cardiology', shift: 'Day 08:00–16:00', status: 'ON DUTY' },
  { name: 'Dr. P. Liu', role: 'Surgeon', dept: 'Surgery', shift: 'Day 08:00–16:00', status: 'ON DUTY' },
  { name: 'Nurse J. Brooks', role: 'Staff Nurse', dept: 'Pediatrics', shift: 'Evening 14:00–22:00', status: 'OFF DUTY' },
  { name: 'Dr. S. Nair', role: 'Radiologist', dept: 'Radiology', shift: 'Day 09:00–17:00', status: 'ON LEAVE' },
  { name: 'Dr. L. Chen', role: 'Pediatrician', dept: 'Pediatrics', shift: 'Night 22:00–06:00', status: 'OFF DUTY' },
  { name: 'Tech. M. Roy', role: 'Lab Technician', dept: 'Laboratory', shift: 'Morning 06:00–14:00', status: 'ON DUTY' },
];

const emergencyCases = [
  { id: 'EMG-2026-0041', desc: 'Trauma – MVA, multi-fractures', triage: 'RED' },
  { id: 'EMG-2026-0042', desc: 'Cardiac arrest – resuscitation in progress', triage: 'RED' },
  { id: 'EMG-2026-0043', desc: 'Severe respiratory distress', triage: 'ORANGE' },
  { id: 'EMG-2026-0044', desc: 'Burns – 35% body surface area', triage: 'RED' },
  { id: 'EMG-2026-0045', desc: 'Stroke – onset < 2 hrs', triage: 'ORANGE' },
  { id: 'EMG-2026-0046', desc: 'Penetrating abdominal wound', triage: 'RED' },
  { id: 'EMG-2026-0047', desc: 'Anaphylactic shock', triage: 'ORANGE' },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-foreground text-background border-2 border-primary px-3 py-2 font-mono text-xs">
        <p className="font-clash text-primary">{label}</p>
        <p>{payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
};

// ─── Status Badge ─────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'ON DUTY': 'bg-[#31EF07] text-foreground',
    'OFF DUTY': 'bg-foreground text-background',
    'ON LEAVE': 'bg-primary text-background',
    OPERATIONAL: 'bg-[#31EF07] text-foreground',
    CRITICAL: 'bg-primary text-background',
  };
  return (
    <span
      className={`font-mono text-[10px] px-2 py-0.5 font-bold tracking-widest ${
        styles[status] ?? 'bg-foreground text-background'
      }`}
    >
      {status}
    </span>
  );
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminId, setAdminId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  const [now, setNow] = useState(new Date());
  const [alertVisible, setAlertVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const blink = setInterval(() => setAlertVisible((v) => !v), 800);
    return () => clearInterval(blink);
  }, []);

  const dateStr = now.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const timeStr = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminId, passcode })
      });

      const data = await response.json();

      if (data.success) {
        setIsAuthenticated(true);
      } else {
        setLoginError(data.message || 'Authentication failed.');
        setPasscode(''); // Clear passcode on failure
      }
    } catch (err) {
      console.error('Login error:', err);
      setLoginError('Server connection error. Ensure the backend is running.');
      setPasscode('');
    } finally {
      setIsLoggingIn(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-foreground flex flex-col font-general">
        <div className="flex-1 flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md bg-background border-2 border-primary p-8 md:p-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <ShieldAlert size={32} className="text-primary" />
              <h2 className="font-clash text-2xl md:text-3xl font-bold uppercase tracking-tight text-foreground">
                RESTRICTED<br />ACCESS
              </h2>
            </div>
            
            <p className="font-mono text-xs text-foreground/60 mb-8 uppercase tracking-widest border-l-2 border-primary pl-3">
              RedCherry Hospital Admin Command Center. Unauthorized access is strictly prohibited.
            </p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest font-bold text-foreground block">
                  Admin ID
                </label>
                <input 
                  type="text" 
                  required
                  value={adminId}
                  onChange={(e) => setAdminId(e.target.value)}
                  className="w-full bg-transparent border-2 border-foreground/20 p-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors text-foreground"
                  placeholder="e.g. ADMIN-001"
                />
              </div>
              
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest font-bold text-foreground block">
                  Security Passcode
                </label>
                <input 
                  type="password" 
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full bg-transparent border-2 border-foreground/20 p-3 font-mono text-sm focus:border-primary focus:outline-none transition-colors text-foreground"
                  placeholder="••••••••"
                />
              </div>
              
              {/* Error Message Display */}
              <AnimatePresence>
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-primary font-mono text-[10px] font-bold uppercase tracking-widest bg-primary/10 border border-primary/20 p-2"
                  >
                    {loginError}
                  </motion.div>
                )}
              </AnimatePresence>

              <button 
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-primary text-background font-clash text-xl font-bold uppercase tracking-widest py-4 mt-4 hover:bg-[#31EF07] hover:text-foreground transition-colors flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingIn ? 'Authenticating...' : 'Authenticate'} 
                {!isLoggingIn && <div className="size-2 bg-background group-hover:bg-foreground rounded-full animate-pulse ml-2" />}
              </button>
            </form>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-general">
      {/* ── Top Header ── */}
      <header className="border-b-4 border-foreground bg-foreground text-background px-6 py-5">
        <div className="max-w-screen-2xl mx-auto flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-clash text-3xl md:text-5xl tracking-tight text-background leading-none">
              ADMIN COMMAND CENTER
            </h1>
            <p className="font-mono text-xs mt-1 text-background/60 tracking-widest uppercase">
              RedCherry Hospital Management System
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <div className="flex items-center gap-2 font-mono text-sm text-background/80">
              <Clock size={14} />
              <span>{dateStr}</span>
            </div>
            <div className="font-mono text-2xl font-bold text-[#31EF07] tracking-widest">
              {timeStr}
            </div>
            <div className="font-mono text-xs text-background/60 tracking-widest uppercase">
              Logged in as:{' '}
              <span className="text-primary font-bold">ADMIN-001</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-4 py-6 space-y-8">

        {/* ── Real-time Emergency Monitor ── */}
        <AnimatePresence>
          {emergencyCases.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-4 border-primary overflow-hidden"
            >
              <div
                className={`flex items-center gap-3 px-4 py-3 bg-primary transition-opacity duration-200 ${
                  alertVisible ? 'opacity-100' : 'opacity-60'
                }`}
              >
                <ShieldAlert size={20} className="text-background shrink-0" />
                <span className="font-clash text-background text-xl tracking-widest">
                  ⚡ LIVE EMERGENCY ALERT — {emergencyCases.length} ACTIVE CASES
                </span>
              </div>
              <div className="bg-background divide-y-2 divide-foreground/20">
                {emergencyCases.map((ec) => (
                  <div
                    key={ec.id}
                    className="flex items-center justify-between px-4 py-2 hover:bg-foreground/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-primary font-bold">
                        {ec.id}
                      </span>
                      <span className="font-mono text-xs text-foreground/80">
                        {ec.desc}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 font-bold tracking-widest border-2 ${
                        ec.triage === 'RED'
                          ? 'border-primary text-primary'
                          : 'border-foreground text-foreground'
                      }`}
                    >
                      TRIAGE {ec.triage}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── KPI Cards ── */}
        <section>
          <h2 className="font-clash text-xl tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
            Key Performance Indicators
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpiCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="border-2 border-foreground bg-background p-4 flex flex-col gap-3 hover:bg-foreground hover:text-background transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={18}
                      className="text-primary group-hover:text-[#31EF07] transition-colors"
                    />
                    <span className="font-mono text-[10px] text-foreground/40 group-hover:text-background/50 tracking-widest uppercase">
                      KPI
                    </span>
                  </div>
                  <div>
                    <div
                      className={`font-clash text-3xl leading-none ${card.color} group-hover:text-background`}
                    >
                      {card.value}
                      <span className="text-base">{card.unit}</span>
                    </div>
                    <p className="font-mono text-[10px] mt-1 text-foreground/60 group-hover:text-background/70 leading-tight uppercase tracking-wide">
                      {card.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Charts ── */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="border-2 border-foreground p-4 bg-background"
          >
            <h3 className="font-clash text-lg tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
              Patient Admissions by Department
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={admissionData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1B0E0D33" />
                <XAxis
                  dataKey="dept"
                  tick={{ fontFamily: 'monospace', fontSize: 10, fill: '#1B0E0D' }}
                  axisLine={{ stroke: '#1B0E0D' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontFamily: 'monospace', fontSize: 10, fill: '#1B0E0D' }}
                  axisLine={{ stroke: '#1B0E0D' }}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="patients"
                  fill="#1B0E0D"
                  stroke="#C72A09"
                  strokeWidth={2}
                  radius={0}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="border-2 border-foreground p-4 bg-background"
          >
            <h3 className="font-clash text-lg tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
              Revenue — Last 7 Days
            </h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1B0E0D33" />
                <XAxis
                  dataKey="day"
                  tick={{ fontFamily: 'monospace', fontSize: 10, fill: '#1B0E0D' }}
                  axisLine={{ stroke: '#1B0E0D' }}
                  tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  tick={{ fontFamily: 'monospace', fontSize: 10, fill: '#1B0E0D' }}
                  axisLine={{ stroke: '#1B0E0D' }}
                  tickLine={false}
                />
                <Tooltip
                  content={({ active, payload, label }) =>
                    active && payload?.length ? (
                      <div className="bg-foreground text-background border-2 border-primary px-3 py-2 font-mono text-xs">
                        <p className="font-clash text-primary">{label}</p>
                        <p>${payload[0].value.toLocaleString()}</p>
                      </div>
                    ) : null
                  }
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#31EF07"
                  strokeWidth={3}
                  dot={{ fill: '#31EF07', stroke: '#1B0E0D', strokeWidth: 2, r: 5 }}
                  activeDot={{ r: 7, fill: '#C72A09' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </section>

        {/* ── Department Status Grid ── */}
        <section>
          <h2 className="font-clash text-xl tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
            Department Status
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {departments.map((dept, i) => {
              const Icon = dept.icon;
              const occupancy =
                dept.capacity > 0
                  ? Math.round((dept.used / dept.capacity) * 100)
                  : null;
              return (
                <motion.div
                  key={dept.name}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="border-2 border-foreground p-4 bg-background space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={16} className="text-primary shrink-0" />
                      <span className="font-clash text-base tracking-wide uppercase">
                        {dept.name}
                      </span>
                    </div>
                    <StatusBadge status={dept.status} />
                  </div>
                  <div className="space-y-1 font-mono text-xs text-foreground/70">
                    <p>
                      <span className="text-foreground font-bold">HEAD:</span>{' '}
                      {dept.head}
                    </p>
                    {occupancy !== null && (
                      <>
                        <p>
                          <span className="text-foreground font-bold">BEDS:</span>{' '}
                          {dept.used}/{dept.capacity}
                        </p>
                        <div className="w-full h-1.5 bg-foreground/20 border border-foreground/30 overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              occupancy >= 90 ? 'bg-primary' : 'bg-[#31EF07]'
                            }`}
                            style={{ width: `${occupancy}%` }}
                          />
                        </div>
                        <p className="text-right text-[10px]">{occupancy}% occupied</p>
                      </>
                    )}
                    <p>
                      <span className="text-foreground font-bold">STAFF:</span>{' '}
                      {dept.staff} active
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── Staff Scheduling Table ── */}
        <section>
          <h2 className="font-clash text-xl tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
            Staff Scheduling
          </h2>
          <div className="border-2 border-foreground overflow-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-foreground text-background">
                <tr>
                  {['Name', 'Role', 'Department', 'Shift', 'Status'].map(
                    (col) => (
                      <th
                        key={col}
                        className="font-clash tracking-widest text-left px-4 py-3 border-r border-background/20 last:border-r-0 whitespace-nowrap"
                      >
                        {col.toUpperCase()}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {staffList.map((s, i) => (
                  <tr
                    key={s.name}
                    className={`border-b-2 border-foreground/10 hover:bg-foreground/5 transition-colors ${
                      i % 2 === 0 ? 'bg-background' : 'bg-foreground/[0.03]'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs font-bold">{s.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/70">{s.role}</td>
                    <td className="px-4 py-3 font-mono text-xs">
                      <span className="border border-foreground px-1.5 py-0.5 text-[10px] tracking-wider">
                        {s.dept}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/70 whitespace-nowrap">
                      {s.shift}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={s.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Resource Allocation Panel ── */}
        <section>
          <h2 className="font-clash text-xl tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
            Resource Allocation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Blood Bank */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="border-2 border-foreground p-4 bg-background space-y-3"
            >
              <div className="flex items-center gap-2 border-b-2 border-foreground pb-2">
                <Droplets size={18} className="text-primary" />
                <h3 className="font-clash text-lg tracking-widest uppercase">Blood Bank</h3>
              </div>
              <div className="space-y-2 font-mono text-xs">
                {[
                  { type: 'A+', units: 12, critical: false },
                  { type: 'B+', units: 8, critical: false },
                  { type: 'O+', units: 24, critical: false },
                  { type: 'AB−', units: 3, critical: true },
                ].map((b) => (
                  <div key={b.type} className="flex items-center justify-between">
                    <span className="font-bold">{b.type}</span>
                    <div className="flex items-center gap-2">
                      <span className={b.critical ? 'text-primary font-bold' : 'text-foreground'}>
                        {b.units} units
                      </span>
                      {b.critical && (
                        <span className="bg-primary text-background text-[10px] px-1.5 py-0.5 font-bold tracking-widest animate-pulse">
                          CRITICAL
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Ambulance Fleet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="border-2 border-foreground p-4 bg-background space-y-3"
            >
              <div className="flex items-center gap-2 border-b-2 border-foreground pb-2">
                <Truck size={18} className="text-primary" />
                <h3 className="font-clash text-lg tracking-widest uppercase">Ambulance Fleet</h3>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span>Available</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="w-8 h-8 bg-[#31EF07] border-2 border-foreground flex items-center justify-center">
                        <Truck size={12} className="text-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span>Dispatched</span>
                  <div className="flex gap-1">
                    {Array.from({ length: 2 }).map((_, i) => (
                      <div key={i} className="w-8 h-8 bg-primary border-2 border-foreground flex items-center justify-center animate-pulse">
                        <Truck size={12} className="text-background" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="border-t-2 border-foreground/20 pt-2 text-foreground/60">
                  Total fleet: 6 units
                </div>
              </div>
            </motion.div>

            {/* Ventilators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="border-2 border-foreground p-4 bg-background space-y-3"
            >
              <div className="flex items-center gap-2 border-b-2 border-foreground pb-2">
                <Wind size={18} className="text-primary" />
                <h3 className="font-clash text-lg tracking-widest uppercase">Ventilators</h3>
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span>Available</span>
                  <span className="font-bold text-[#31EF07] text-xl font-clash">18</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>In Use</span>
                  <span className="font-bold text-primary text-xl font-clash">6</span>
                </div>
                <div className="w-full h-2 bg-foreground/20 border border-foreground/30">
                  <div
                    className="h-full bg-primary"
                    style={{ width: `${(6 / 24) * 100}%` }}
                  />
                </div>
                <p className="text-right text-[10px] text-foreground/50">
                  {Math.round((6 / 24) * 100)}% utilisation (6/24 total)
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Quick Links ── */}
        <section>
          <h2 className="font-clash text-xl tracking-widest uppercase mb-4 border-b-2 border-foreground pb-2">
            Quick Navigation
          </h2>
          <div className="flex flex-wrap gap-3">
            {[
              { to: '/patients', label: 'Patient Records' },
              { to: '/staff', label: 'Staff Management' },
              { to: '/appointments', label: 'Appointments' },
              { to: '/billing', label: 'Billing' },
              { to: '/inventory', label: 'Inventory' },
              { to: '/reports', label: 'Reports' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="border-2 border-foreground px-4 py-2 font-clash tracking-widest text-sm hover:bg-foreground hover:text-background transition-colors uppercase"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
