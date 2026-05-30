import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FlaskConical,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText,
  Upload,
  ChevronRight,
  Beaker,
  Activity,
  Microscope,
  Zap,
  Package,
  Eye,
  X,
  TrendingUp,
  BarChart3,
  Scan,
  ImageIcon,
  Radio,
} from 'lucide-react';
import Footer from '../components/Footer';

/* ─────────────────────────────────────────────
   TYPE DEFINITIONS
───────────────────────────────────────────── */
type TestStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'CRITICAL';
type InventoryLevel = 'ADEQUATE' | 'LOW' | 'CRITICAL';
type UrgencyLevel = 'Routine' | 'Urgent' | 'STAT';
type RadiologyStatus = 'SCHEDULED' | 'IN PROGRESS' | 'REPORTED' | 'PENDING REVIEW';

interface LabResult {
  testId: string;
  patientId: string;
  patientName: string;
  testType: string;
  orderedBy: string;
  collectionTime: string;
  status: TestStatus;
  result: string;
}

interface InventoryItem {
  name: string;
  stock: number;
  maxStock: number;
  level: InventoryLevel;
  unit: string;
}

interface RadiologyRequest {
  patient: string;
  type: 'X-Ray' | 'CT' | 'MRI' | 'Ultrasound';
  bodyPart: string;
  status: RadiologyStatus;
  radiologist: string;
}

/* ─────────────────────────────────────────────
   STATIC DATA
───────────────────────────────────────────── */
const LAB_RESULTS: LabResult[] = [
  {
    testId: 'TST-20240101',
    patientId: 'PAT-3842',
    patientName: 'Marcus Whitfield',
    testType: 'Complete Blood Count',
    orderedBy: 'Dr. Reyes',
    collectionTime: '06:30 AM',
    status: 'COMPLETED',
    result: 'Normal',
  },
  {
    testId: 'TST-20240102',
    patientId: 'PAT-5511',
    patientName: 'Ava Thornton',
    testType: 'Lipid Panel',
    orderedBy: 'Dr. Okafor',
    collectionTime: '07:15 AM',
    status: 'CRITICAL',
    result: 'LDL 245 mg/dL ↑',
  },
  {
    testId: 'TST-20240103',
    patientId: 'PAT-2910',
    patientName: 'James Delacroix',
    testType: 'Blood Glucose',
    orderedBy: 'Dr. Chen',
    collectionTime: '07:45 AM',
    status: 'PROCESSING',
    result: '—',
  },
  {
    testId: 'TST-20240104',
    patientId: 'PAT-8823',
    patientName: 'Priya Nair',
    testType: 'HbA1c',
    orderedBy: 'Dr. Reyes',
    collectionTime: '08:00 AM',
    status: 'PENDING',
    result: '—',
  },
  {
    testId: 'TST-20240105',
    patientId: 'PAT-6647',
    patientName: 'Samuel Obi',
    testType: 'Liver Function',
    orderedBy: 'Dr. Martinez',
    collectionTime: '08:20 AM',
    status: 'COMPLETED',
    result: 'Elevated ALT',
  },
  {
    testId: 'TST-20240106',
    patientId: 'PAT-1104',
    patientName: 'Elena Sorokina',
    testType: 'Thyroid Panel',
    orderedBy: 'Dr. Kim',
    collectionTime: '08:45 AM',
    status: 'CRITICAL',
    result: 'TSH < 0.01 ↓↓',
  },
  {
    testId: 'TST-20240107',
    patientId: 'PAT-7732',
    patientName: 'Ben Alcantara',
    testType: 'Kidney Function',
    orderedBy: 'Dr. Okafor',
    collectionTime: '09:10 AM',
    status: 'PROCESSING',
    result: '—',
  },
  {
    testId: 'TST-20240108',
    patientId: 'PAT-3399',
    patientName: 'Fatima Al-Rashid',
    testType: 'Urine Analysis',
    orderedBy: 'Dr. Chen',
    collectionTime: '09:30 AM',
    status: 'COMPLETED',
    result: 'Normal',
  },
];

const INVENTORY_ITEMS: InventoryItem[] = [
  { name: 'CBC Reagent Kit', stock: 12, maxStock: 100, level: 'CRITICAL', unit: 'kits' },
  { name: 'Glucose Test Strips', stock: 340, maxStock: 500, level: 'ADEQUATE', unit: 'strips' },
  { name: 'Blood Culture Bottles', stock: 28, maxStock: 200, level: 'LOW', unit: 'bottles' },
  { name: 'Urine Sample Cups', stock: 215, maxStock: 300, level: 'ADEQUATE', unit: 'cups' },
  { name: 'Lipid Panel Cartridges', stock: 9, maxStock: 80, level: 'CRITICAL', unit: 'cartridges' },
  { name: 'HbA1c Test Kits', stock: 65, maxStock: 150, level: 'LOW', unit: 'kits' },
];

const RADIOLOGY_REQUESTS: RadiologyRequest[] = [
  { patient: 'Marcus Whitfield', type: 'X-Ray', bodyPart: 'Chest', status: 'REPORTED', radiologist: 'Dr. Anand' },
  { patient: 'Ava Thornton', type: 'CT', bodyPart: 'Abdomen', status: 'IN PROGRESS', radiologist: 'Dr. Liang' },
  { patient: 'James Delacroix', type: 'MRI', bodyPart: 'Brain', status: 'SCHEDULED', radiologist: 'Dr. Anand' },
  { patient: 'Priya Nair', type: 'Ultrasound', bodyPart: 'Pelvis', status: 'PENDING REVIEW', radiologist: 'Dr. Liang' },
  { patient: 'Samuel Obi', type: 'X-Ray', bodyPart: 'Lumbar Spine', status: 'REPORTED', radiologist: 'Dr. Patel' },
];

const ALL_TESTS = [
  'Complete Blood Count',
  'Lipid Panel',
  'Blood Glucose',
  'HbA1c',
  'Liver Function',
  'Kidney Function',
  'Thyroid Panel',
  'Urine Analysis',
  'Blood Culture',
  'X-Ray Chest',
  'CT Scan',
  'MRI Brain',
  'ECG',
  'Bone Density',
];

const PIPELINE_STAGES = [
  { label: 'SAMPLE COLLECTED', count: 18, icon: Beaker },
  { label: 'PROCESSING', count: 12, icon: FlaskConical },
  { label: 'ANALYSIS', count: 7, icon: Microscope },
  { label: 'REVIEW', count: 4, icon: Eye },
  { label: 'REPORTED', count: 209, icon: FileText },
];

/* ─────────────────────────────────────────────
   HELPER COMPONENTS
───────────────────────────────────────────── */
const statusConfig: Record<TestStatus, { bg: string; text: string; border: string }> = {
  PENDING: { bg: 'bg-yellow-400/20', text: 'text-yellow-500', border: 'border-yellow-400' },
  PROCESSING: { bg: 'bg-blue-400/20', text: 'text-blue-400', border: 'border-blue-400' },
  COMPLETED: { bg: 'bg-[#31EF07]/20', text: 'text-[#31EF07]', border: 'border-[#31EF07]' },
  CRITICAL: { bg: 'bg-[#C72A09]/20', text: 'text-[#C72A09]', border: 'border-[#C72A09]' },
};

const radiologyStatusConfig: Record<RadiologyStatus, string> = {
  SCHEDULED: 'text-blue-400 bg-blue-400/10 border-blue-400',
  'IN PROGRESS': 'text-yellow-400 bg-yellow-400/10 border-yellow-400',
  REPORTED: 'text-[#31EF07] bg-[#31EF07]/10 border-[#31EF07]',
  'PENDING REVIEW': 'text-orange-400 bg-orange-400/10 border-orange-400',
};

const inventoryConfig: Record<InventoryLevel, { bar: string; text: string; label: string }> = {
  ADEQUATE: { bar: 'bg-[#31EF07]', text: 'text-[#31EF07]', label: 'ADEQUATE' },
  LOW: { bar: 'bg-yellow-400', text: 'text-yellow-400', label: 'LOW' },
  CRITICAL: { bar: 'bg-[#C72A09]', text: 'text-[#C72A09]', label: 'CRITICAL' },
};

const radiologyTypeIcon: Record<string, React.ReactNode> = {
  'X-Ray': <Radio size={14} />,
  CT: <Scan size={14} />,
  MRI: <Activity size={14} />,
  Ultrasound: <ImageIcon size={14} />,
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const Laboratory = () => {
  // Form state
  const [patientId, setPatientId] = useState('');
  const [patientName, setPatientName] = useState('');
  const [doctorOrdering, setDoctorOrdering] = useState('');
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [urgency, setUrgency] = useState<UrgencyLevel>('Routine');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Radiology upload state
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Alert dismiss state
  const [alertDismissed, setAlertDismissed] = useState(false);

  const criticalResults = LAB_RESULTS.filter((r) => r.status === 'CRITICAL');
  const hasCritical = criticalResults.length > 0 && !alertDismissed;

  const toggleTest = (test: string) => {
    setSelectedTests((prev) =>
      prev.includes(test) ? prev.filter((t) => t !== test) : [...prev, test]
    );
  };

  const handleBookTest = () => {
    if (!patientId || !patientName || selectedTests.length === 0) return;
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 3000);
    setPatientId('');
    setPatientName('');
    setDoctorOrdering('');
    setSelectedTests([]);
    setSpecialInstructions('');
    setUrgency('Routine');
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setUploadedFile(file.name);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-general">

      {/* ── CRITICAL ALERT ── */}
      <AnimatePresence>
        {hasCritical && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden sticky top-0 z-50"
          >
            <motion.div
              animate={{ borderColor: ['#C72A09', '#ff6b6b', '#C72A09'] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="bg-[#C72A09] border-b-4 border-[#C72A09] px-6 py-3 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <AlertTriangle size={20} className="text-white" />
                </motion.div>
                <span className="font-clash text-white text-sm font-bold uppercase tracking-widest">
                  ⚠ CRITICAL RESULTS ALERT —
                </span>
                <span className="font-mono text-white/90 text-xs">
                  {criticalResults.length} critical result{criticalResults.length > 1 ? 's' : ''} require immediate physician notification:{' '}
                  {criticalResults.map((r) => `${r.patientName} (${r.testType})`).join(' · ')}
                </span>
              </div>
              <button
                onClick={() => setAlertDismissed(true)}
                className="text-white/70 hover:text-white transition-colors flex-shrink-0"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO HEADER ── */}
      <section className="bg-foreground text-background px-6 md:px-12 pt-16 pb-10 border-b-4 border-[#C72A09]">
        <div className="max-w-[1400px] mx-auto">
          {/* Department meta bar */}
          <div className="flex flex-wrap items-center gap-4 mb-8 font-mono text-xs text-background/50 uppercase tracking-widest border-b border-background/10 pb-4">
            <span className="flex items-center gap-2">
              <span className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
              REDCHERRY HOSPITAL SYSTEM
            </span>
            <ChevronRight size={12} />
            <span>DIAGNOSTIC SERVICES</span>
            <ChevronRight size={12} />
            <span className="text-background/80">LABORATORY</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            {/* Title */}
            <div>
              <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                <FlaskConical size={14} />
                DEPT-LAB-008 · PATHOLOGY & DIAGNOSTICS
              </div>
              <h1 className="font-clash text-6xl md:text-8xl xl:text-[9rem] leading-[0.85] uppercase text-background tracking-tighter">
                LABORATORY
                <br />
                <span className="text-[#C72A09]">&</span> DIAGNOSTICS
              </h1>
            </div>

            {/* Status metadata cards */}
            <div className="flex flex-col gap-2 lg:items-end flex-shrink-0">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Lab Code', value: 'DEPT-LAB-008' },
                  { label: 'Status', value: 'OPERATIONAL' },
                  { label: 'Turnaround', value: '2–4 HRS' },
                ].map((meta) => (
                  <div
                    key={meta.label}
                    className="border-2 border-background/20 p-3 min-w-[110px] hover:border-[#C72A09] transition-colors"
                  >
                    <div className="font-mono text-[10px] text-background/40 uppercase mb-1">
                      {meta.label}
                    </div>
                    <div
                      className={`font-clash text-sm font-bold uppercase ${
                        meta.value === 'OPERATIONAL' ? 'text-[#31EF07]' : 'text-background'
                      }`}
                    >
                      {meta.value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="font-mono text-[11px] text-background/30 text-right mt-1">
                LAST UPDATED: TODAY 09:47 AM · AUTO-REFRESH: 60s
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ROW ── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x-2 divide-y-2 lg:divide-y-0 divide-foreground">
          {[
            { label: 'Tests Today', value: '247', icon: BarChart3, color: 'text-foreground', accent: '#1B0E0D' },
            { label: 'Pending Results', value: '38', icon: Clock, color: 'text-yellow-500', accent: '#f59e0b' },
            { label: 'Critical Results', value: '3', icon: AlertTriangle, color: 'text-[#C72A09]', accent: '#C72A09' },
            { label: 'Reports Sent', value: '209', icon: TrendingUp, color: 'text-[#31EF07]', accent: '#31EF07' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="p-8 flex flex-col gap-2 hover:bg-foreground/5 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-foreground/50 uppercase tracking-widest">
                  {stat.label}
                </span>
                <stat.icon size={18} className={`${stat.color} opacity-60 group-hover:opacity-100 transition-opacity`} />
              </div>
              <div className={`font-clash text-6xl font-bold ${stat.color} leading-none`}>
                {stat.value}
              </div>
              <div
                className="h-1 mt-2 w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: stat.accent }}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── TEST BOOKING FORM ── */}
      <section className="px-6 md:px-12 py-16 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.25em] mb-2">
                MODULE 02
              </div>
              <h2 className="font-clash text-4xl md:text-5xl uppercase">
                BOOK A TEST
              </h2>
            </div>
            <div className="hidden md:flex items-center gap-2 font-mono text-xs text-foreground/40 border-2 border-foreground/20 px-4 py-2">
              <Zap size={12} className="text-[#31EF07]" />
              STAT ORDERS PRIORITISED
            </div>
          </div>

          <div className="border-2 border-foreground p-8 bg-background">
            {/* Patient Info Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Patient ID *', value: patientId, setter: setPatientId, placeholder: 'PAT-XXXX' },
                { label: 'Patient Name *', value: patientName, setter: setPatientName, placeholder: 'Full legal name' },
                { label: 'Doctor Ordering', value: doctorOrdering, setter: setDoctorOrdering, placeholder: 'Dr. Surname' },
              ].map((field) => (
                <div key={field.label} className="flex flex-col gap-2">
                  <label className="font-mono text-xs uppercase text-foreground/60 tracking-wider">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    placeholder={field.placeholder}
                    className="border-2 border-foreground bg-transparent px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#C72A09] placeholder:text-foreground/30 transition-colors"
                  />
                </div>
              ))}
            </div>

            {/* Test Selection Grid */}
            <div className="mb-8">
              <label className="font-mono text-xs uppercase text-foreground/60 tracking-wider block mb-4">
                Test Type — Select All That Apply *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
                {ALL_TESTS.map((test) => {
                  const isSelected = selectedTests.includes(test);
                  return (
                    <button
                      key={test}
                      onClick={() => toggleTest(test)}
                      className={`border-2 px-3 py-3 text-left font-mono text-[11px] uppercase leading-tight transition-all duration-150 ${
                        isSelected
                          ? 'border-[#C72A09] bg-[#C72A09] text-white'
                          : 'border-foreground/30 hover:border-foreground text-foreground/70 hover:text-foreground'
                      }`}
                    >
                      {isSelected && <CheckCircle size={10} className="mb-1" />}
                      {test}
                    </button>
                  );
                })}
              </div>
              {selectedTests.length > 0 && (
                <div className="mt-3 font-mono text-xs text-[#C72A09]">
                  {selectedTests.length} test{selectedTests.length > 1 ? 's' : ''} selected
                </div>
              )}
            </div>

            {/* Urgency */}
            <div className="mb-8">
              <label className="font-mono text-xs uppercase text-foreground/60 tracking-wider block mb-4">
                Urgency Level
              </label>
              <div className="flex gap-3">
                {(['Routine', 'Urgent', 'STAT'] as UrgencyLevel[]).map((u) => (
                  <button
                    key={u}
                    onClick={() => setUrgency(u)}
                    className={`border-2 px-6 py-3 font-clash text-sm uppercase tracking-wider transition-all ${
                      urgency === u
                        ? u === 'STAT'
                          ? 'border-[#C72A09] bg-[#C72A09] text-white'
                          : u === 'Urgent'
                          ? 'border-yellow-500 bg-yellow-500 text-foreground'
                          : 'border-foreground bg-foreground text-background'
                        : 'border-foreground/30 text-foreground/60 hover:border-foreground hover:text-foreground'
                    }`}
                  >
                    {u === 'STAT' && <span className="mr-1">⚡</span>}
                    {u}
                  </button>
                ))}
              </div>
            </div>

            {/* Special Instructions */}
            <div className="mb-8">
              <label className="font-mono text-xs uppercase text-foreground/60 tracking-wider block mb-4">
                Special Instructions / Clinical Notes
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Enter any special handling, fasting status, allergies, or clinical context..."
                rows={4}
                className="w-full border-2 border-foreground bg-transparent px-4 py-3 font-mono text-sm focus:outline-none focus:border-[#C72A09] placeholder:text-foreground/30 transition-colors resize-none"
              />
            </div>

            {/* Submit */}
            <div className="flex items-center gap-4">
              <motion.button
                onClick={handleBookTest}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#C72A09] text-white font-clash text-lg uppercase px-10 py-4 hover:bg-foreground transition-colors flex items-center gap-3"
              >
                <FlaskConical size={20} />
                BOOK TEST
              </motion.button>
              <AnimatePresence>
                {bookingSuccess && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 font-mono text-sm text-[#31EF07] border-2 border-[#31EF07] px-4 py-3"
                  >
                    <CheckCircle size={16} />
                    Test booked successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── TEST RESULTS TABLE ── */}
      <section className="px-6 md:px-12 py-16 border-b-2 border-foreground bg-foreground/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.25em] mb-2">
                MODULE 03
              </div>
              <h2 className="font-clash text-4xl md:text-5xl uppercase">
                TEST RESULTS
              </h2>
            </div>
            <div className="font-mono text-xs text-foreground/40 border-2 border-foreground/20 px-4 py-2">
              TODAY · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>

          <div className="border-2 border-foreground overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead>
                <tr className="bg-foreground text-background">
                  {['Test ID', 'Patient ID', 'Patient Name', 'Test Type', 'Ordered By', 'Collection', 'Status', 'Result', 'Action'].map(
                    (col) => (
                      <th
                        key={col}
                        className="px-4 py-3 text-left font-mono text-[11px] uppercase tracking-widest border-r border-background/10 last:border-r-0"
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {LAB_RESULTS.map((row, i) => {
                  const isCritical = row.status === 'CRITICAL';
                  const cfg = statusConfig[row.status];
                  return (
                    <motion.tr
                      key={row.testId}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className={`border-b border-foreground/20 last:border-b-0 transition-colors hover:bg-foreground/5 ${
                        isCritical ? 'border-l-4 border-l-[#C72A09] bg-[#C72A09]/5' : ''
                      }`}
                    >
                      <td className="px-4 py-4 font-mono text-xs text-foreground/60">{row.testId}</td>
                      <td className="px-4 py-4 font-mono text-xs font-bold">{row.patientId}</td>
                      <td className="px-4 py-4 font-mono text-sm font-medium flex items-center gap-2">
                        {isCritical && (
                          <AlertTriangle size={14} className="text-[#C72A09] flex-shrink-0" />
                        )}
                        {row.patientName}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-foreground/80">{row.testType}</td>
                      <td className="px-4 py-4 font-mono text-xs text-foreground/60">{row.orderedBy}</td>
                      <td className="px-4 py-4 font-mono text-xs text-foreground/60">{row.collectionTime}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block border px-2 py-1 font-mono text-[10px] uppercase font-bold tracking-wider ${cfg.bg} ${cfg.text} ${cfg.border}`}
                        >
                          {row.status === 'CRITICAL' && (
                            <motion.span
                              animate={{ opacity: [1, 0.4, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                              className="mr-1"
                            >
                              ●
                            </motion.span>
                          )}
                          {row.status}
                        </span>
                      </td>
                      <td
                        className={`px-4 py-4 font-mono text-xs font-bold ${
                          isCritical ? 'text-[#C72A09]' : row.result === '—' ? 'text-foreground/30' : 'text-foreground'
                        }`}
                      >
                        {row.result}
                      </td>
                      <td className="px-4 py-4">
                        <button className="border border-foreground/30 hover:border-[#C72A09] hover:text-[#C72A09] font-mono text-[10px] uppercase px-3 py-2 flex items-center gap-1 transition-colors whitespace-nowrap">
                          <Eye size={11} />
                          View Report
                        </button>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── SAMPLE TRACKING PIPELINE ── */}
      <section className="px-6 md:px-12 py-16 border-b-2 border-foreground bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.25em] mb-2">
              MODULE 04
            </div>
            <h2 className="font-clash text-4xl md:text-5xl uppercase text-background">
              SAMPLE PIPELINE
            </h2>
          </div>

          {/* Pipeline visual */}
          <div className="flex flex-col lg:flex-row items-stretch gap-0 border-2 border-background/20 overflow-hidden">
            {PIPELINE_STAGES.map((stage, i) => {
              const Icon = stage.icon;
              const isLast = i === PIPELINE_STAGES.length - 1;
              return (
                <div key={stage.label} className="flex flex-1 items-stretch">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`flex-1 p-6 flex flex-col gap-4 border-r border-background/10 last:border-r-0 hover:bg-background/5 transition-colors group ${
                      i === 0 ? 'border-l-4 border-l-[#31EF07]' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        size={20}
                        className={`${
                          i === 0 ? 'text-[#31EF07]' : i === PIPELINE_STAGES.length - 1 ? 'text-[#31EF07]' : 'text-background/50'
                        } group-hover:text-[#31EF07] transition-colors`}
                      />
                      <span className="font-mono text-[10px] text-background/30 uppercase">
                        STAGE {i + 1}
                      </span>
                    </div>

                    <div className="font-clash text-5xl text-background font-bold">
                      {stage.count}
                    </div>

                    <div className="font-mono text-[11px] text-background/50 uppercase tracking-wider leading-tight">
                      {stage.label}
                    </div>

                    {/* Progress bar */}
                    <div className="h-1 bg-background/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((stage.count / 250) * 100, 100)}%` }}
                        transition={{ delay: i * 0.15 + 0.3, duration: 0.8 }}
                        className="h-full bg-[#31EF07]"
                      />
                    </div>
                  </motion.div>

                  {/* Arrow connector */}
                  {!isLast && (
                    <div className="hidden lg:flex items-center justify-center w-0 relative">
                      <ChevronRight
                        size={24}
                        className="text-[#C72A09] absolute z-10 -right-3"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 font-mono text-xs text-background/30 flex items-center gap-2">
            <div className="size-1.5 bg-[#31EF07] rounded-full animate-pulse" />
            Pipeline auto-refreshes every 60 seconds · Total active samples: 41
          </div>
        </div>
      </section>

      {/* ── RADIOLOGY SECTION ── */}
      <section className="px-6 md:px-12 py-16 border-b-2 border-foreground">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-10">
            <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.25em] mb-2">
              MODULE 05
            </div>
            <h2 className="font-clash text-4xl md:text-5xl uppercase">
              RADIOLOGY & IMAGING
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Upload Area */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div className="font-mono text-xs uppercase text-foreground/50 tracking-widest">
                Upload Radiology Image
              </div>
              <motion.div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={() => setIsDragOver(false)}
                animate={{
                  borderColor: isDragOver ? '#31EF07' : '#1B0E0D',
                  backgroundColor: isDragOver ? 'rgba(49, 239, 7, 0.05)' : 'transparent',
                }}
                className="border-2 border-dashed border-foreground p-10 flex flex-col items-center justify-center gap-4 min-h-[260px] cursor-pointer hover:border-[#C72A09] transition-colors"
              >
                {uploadedFile ? (
                  <div className="flex flex-col items-center gap-3 text-center">
                    <CheckCircle size={40} className="text-[#31EF07]" />
                    <div className="font-mono text-sm text-[#31EF07]">{uploadedFile}</div>
                    <button
                      onClick={() => setUploadedFile(null)}
                      className="font-mono text-xs text-foreground/40 hover:text-[#C72A09] transition-colors underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload size={36} className={isDragOver ? 'text-[#31EF07]' : 'text-foreground/30'} />
                    <div className="text-center">
                      <div className="font-clash text-lg uppercase text-foreground/60">
                        Drop Image Here
                      </div>
                      <div className="font-mono text-xs text-foreground/30 mt-1">
                        DICOM · PNG · JPG · TIFF accepted
                      </div>
                    </div>
                    <label className="border-2 border-foreground px-5 py-2 font-mono text-xs uppercase hover:bg-foreground hover:text-background transition-colors cursor-pointer">
                      Browse Files
                      <input type="file" className="hidden" accept=".dcm,.png,.jpg,.jpeg,.tiff" onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setUploadedFile(f.name);
                      }} />
                    </label>
                  </>
                )}
              </motion.div>

              {/* Radiology type legend */}
              <div className="grid grid-cols-2 gap-2">
                {(['X-Ray', 'CT', 'MRI', 'Ultrasound'] as const).map((type) => (
                  <div key={type} className="border border-foreground/20 px-3 py-2 flex items-center gap-2 font-mono text-xs text-foreground/60">
                    <span className="text-[#C72A09]">{radiologyTypeIcon[type]}</span>
                    {type}
                  </div>
                ))}
              </div>
            </div>

            {/* Radiology Requests Table */}
            <div className="lg:col-span-3">
              <div className="font-mono text-xs uppercase text-foreground/50 tracking-widest mb-4">
                Recent Radiology Requests
              </div>
              <div className="border-2 border-foreground overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-foreground text-background">
                      {['Patient', 'Type', 'Body Part', 'Status', 'Radiologist'].map((col) => (
                        <th
                          key={col}
                          className="px-4 py-3 text-left font-mono text-[10px] uppercase tracking-widest border-r border-background/10 last:border-r-0"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {RADIOLOGY_REQUESTS.map((req, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.07 }}
                        className="border-b border-foreground/20 last:border-b-0 hover:bg-foreground/5 transition-colors"
                      >
                        <td className="px-4 py-3 font-mono text-xs font-medium">{req.patient}</td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1.5 font-mono text-xs text-[#C72A09]">
                            {radiologyTypeIcon[req.type]}
                            {req.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-foreground/60">{req.bodyPart}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block border px-2 py-0.5 font-mono text-[9px] uppercase font-bold tracking-wider ${radiologyStatusConfig[req.status]}`}
                          >
                            {req.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-foreground/60">{req.radiologist}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LAB INVENTORY ── */}
      <section className="px-6 md:px-12 py-16 border-b-2 border-foreground bg-foreground/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="font-mono text-[#C72A09] text-xs uppercase tracking-[0.25em] mb-2">
                MODULE 06
              </div>
              <h2 className="font-clash text-4xl md:text-5xl uppercase">
                LAB INVENTORY
              </h2>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="flex items-center gap-1.5 text-[#31EF07]">
                <span className="size-2 bg-[#31EF07] rounded-full" /> ADEQUATE
              </span>
              <span className="flex items-center gap-1.5 text-yellow-400">
                <span className="size-2 bg-yellow-400 rounded-full" /> LOW
              </span>
              <span className="flex items-center gap-1.5 text-[#C72A09]">
                <span className="size-2 bg-[#C72A09] rounded-full" /> CRITICAL
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INVENTORY_ITEMS.map((item, i) => {
              const cfg = inventoryConfig[item.level];
              const pct = Math.round((item.stock / item.maxStock) * 100);
              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`border-2 p-5 flex flex-col gap-4 hover:bg-foreground/5 transition-colors ${
                    item.level === 'CRITICAL'
                      ? 'border-[#C72A09]'
                      : item.level === 'LOW'
                      ? 'border-yellow-400/60'
                      : 'border-foreground/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Package size={16} className={cfg.text} />
                      <span className="font-mono text-sm font-medium">{item.name}</span>
                    </div>
                    <span
                      className={`font-mono text-[10px] uppercase font-bold px-2 py-1 border ${cfg.text} ${
                        item.level === 'CRITICAL'
                          ? 'border-[#C72A09] bg-[#C72A09]/10'
                          : item.level === 'LOW'
                          ? 'border-yellow-400 bg-yellow-400/10'
                          : 'border-[#31EF07] bg-[#31EF07]/10'
                      }`}
                    >
                      {cfg.label}
                    </span>
                  </div>

                  {/* Stock bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5 font-mono text-xs text-foreground/50">
                      <span>
                        {item.stock} / {item.maxStock} {item.unit}
                      </span>
                      <span className={cfg.text}>{pct}%</span>
                    </div>
                    <div className="h-2 bg-foreground/10 overflow-hidden border border-foreground/20">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: i * 0.1 + 0.4, duration: 0.7 }}
                        className={`h-full ${cfg.bar}`}
                      />
                    </div>
                  </div>

                  {item.level !== 'ADEQUATE' && (
                    <button className="font-mono text-[11px] uppercase text-foreground/50 hover:text-[#C72A09] transition-colors text-left flex items-center gap-1">
                      <Zap size={11} />
                      Request restock →
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <Footer />
    </div>
  );
};

export default Laboratory;
