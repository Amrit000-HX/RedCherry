import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Pill,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  Package,
  ShoppingCart,
  Clock,
  ChevronRight,
  RefreshCw,
  Truck,
  FlaskConical,
  Zap,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router';
import Footer from '../components/Footer';

/* ── Types ───────────────────────────────────────────────────── */
type StockStatus = 'ADEQUATE' | 'LOW' | 'CRITICAL';
type OrderStatus = 'ORDERED' | 'SHIPPED' | 'DELIVERED';
type Priority = 'URGENT' | 'HIGH' | 'NORMAL';

interface Medicine {
  name: string;
  category: string;
  sku: string;
  stock: number;
  unit: string;
  reorderLevel: number;
  status: StockStatus;
  expiry: string;
}

interface Order {
  id: string;
  supplier: string;
  medicine: string;
  quantity: string;
  status: OrderStatus;
  expectedDate: string;
}

interface QueueItem {
  queueNo: string;
  patient: string;
  prescriptionId: string;
  medicineCount: number;
  priority: Priority;
}

/* ── Data ────────────────────────────────────────────────────── */
const medicines: Medicine[] = [
  { name: 'Amoxicillin 500mg', category: 'Antibiotic', sku: 'RX-AMX-500', stock: 450, unit: 'Capsules', reorderLevel: 100, status: 'ADEQUATE', expiry: '2026-08-15' },
  { name: 'Metformin 850mg', category: 'Antidiabetic', sku: 'RX-MET-850', stock: 85, unit: 'Tablets', reorderLevel: 150, status: 'LOW', expiry: '2026-11-20' },
  { name: 'Lisinopril 10mg', category: 'Antihypertensive', sku: 'RX-LIS-010', stock: 320, unit: 'Tablets', reorderLevel: 80, status: 'ADEQUATE', expiry: '2027-02-28' },
  { name: 'Morphine 10mg/mL', category: 'Opioid Analgesic', sku: 'RX-MOR-010', stock: 12, unit: 'Vials', reorderLevel: 30, status: 'CRITICAL', expiry: '2026-06-01' },
  { name: 'Atorvastatin 20mg', category: 'Statin', sku: 'RX-ATV-020', stock: 230, unit: 'Tablets', reorderLevel: 60, status: 'ADEQUATE', expiry: '2027-01-10' },
  { name: 'Insulin Regular', category: 'Hormone', sku: 'RX-INS-REG', stock: 48, unit: 'Vials', reorderLevel: 60, status: 'LOW', expiry: '2026-07-05' },
  { name: 'Ceftriaxone 1g IV', category: 'Antibiotic', sku: 'RX-CEF-1GV', stock: 78, unit: 'Vials', reorderLevel: 40, status: 'ADEQUATE', expiry: '2026-10-30' },
  { name: 'Salbutamol Inhaler', category: 'Bronchodilator', sku: 'RX-SAL-INH', stock: 15, unit: 'Inhalers', reorderLevel: 25, status: 'CRITICAL', expiry: '2026-09-18' },
  { name: 'Paracetamol 500mg', category: 'Analgesic', sku: 'RX-PAR-500', stock: 890, unit: 'Tablets', reorderLevel: 200, status: 'ADEQUATE', expiry: '2027-05-12' },
  { name: 'Warfarin 5mg', category: 'Anticoagulant', sku: 'RX-WAR-005', stock: 67, unit: 'Tablets', reorderLevel: 80, status: 'LOW', expiry: '2026-12-01' },
  { name: 'Omeprazole 20mg', category: 'PPI', sku: 'RX-OME-020', stock: 412, unit: 'Capsules', reorderLevel: 100, status: 'ADEQUATE', expiry: '2027-03-22' },
  { name: 'Diazepam 5mg', category: 'Benzodiazepine', sku: 'RX-DZP-005', stock: 8, unit: 'Tablets', reorderLevel: 20, status: 'CRITICAL', expiry: '2026-05-30' },
];

const orders: Order[] = [
  { id: 'ORD-2026-0881', supplier: 'MediCore Pharma Ltd.', medicine: 'Morphine 10mg/mL × 50 Vials', quantity: '50 Vials', status: 'ORDERED', expectedDate: '2026-05-28' },
  { id: 'ORD-2026-0882', supplier: 'GlobalRx Distributors', medicine: 'Diazepam 5mg × 200 Tablets', quantity: '200 Tablets', status: 'SHIPPED', expectedDate: '2026-05-27' },
  { id: 'ORD-2026-0883', supplier: 'AlphaMed Supply Co.', medicine: 'Salbutamol Inhaler × 40 Units', quantity: '40 Inhalers', status: 'SHIPPED', expectedDate: '2026-05-26' },
  { id: 'ORD-2026-0880', supplier: 'PharmaLink India', medicine: 'Metformin 850mg × 500 Tablets', quantity: '500 Tablets', status: 'DELIVERED', expectedDate: '2026-05-24' },
];

const dispensingQueue: QueueItem[] = [
  { queueNo: 'Q-001', patient: 'Rahul Sharma', prescriptionId: 'RX-2026-4471', medicineCount: 3, priority: 'URGENT' },
  { queueNo: 'Q-002', patient: 'Priya Menon', prescriptionId: 'RX-2026-4472', medicineCount: 2, priority: 'HIGH' },
  { queueNo: 'Q-003', patient: 'James D\'Souza', prescriptionId: 'RX-2026-4473', medicineCount: 5, priority: 'NORMAL' },
  { queueNo: 'Q-004', patient: 'Sunita Patel', prescriptionId: 'RX-2026-4474', medicineCount: 1, priority: 'HIGH' },
  { queueNo: 'Q-005', patient: 'Arjun Nair', prescriptionId: 'RX-2026-4475', medicineCount: 4, priority: 'NORMAL' },
];

/* ── Status Helpers ──────────────────────────────────────────── */
const stockStatusStyles: Record<StockStatus, string> = {
  ADEQUATE: 'bg-[#31EF07]/10 text-[#1a8a00] border border-[#31EF07]',
  LOW: 'bg-yellow-50 text-yellow-800 border border-yellow-400',
  CRITICAL: 'bg-red-50 text-red-800 border border-red-500',
};

const rowBorderStyles: Record<StockStatus, string> = {
  ADEQUATE: '',
  LOW: 'border-l-4 border-l-yellow-400',
  CRITICAL: 'border-l-4 border-l-red-500',
};

const orderStatusStyles: Record<OrderStatus, string> = {
  ORDERED: 'bg-blue-50 text-blue-800 border border-blue-400',
  SHIPPED: 'bg-yellow-50 text-yellow-800 border border-yellow-400',
  DELIVERED: 'bg-[#31EF07]/10 text-[#1a8a00] border border-[#31EF07]',
};

const priorityStyles: Record<Priority, string> = {
  URGENT: 'bg-red-50 text-red-800 border border-red-500',
  HIGH: 'bg-orange-50 text-orange-800 border border-orange-400',
  NORMAL: 'bg-background text-foreground/60 border border-foreground/30',
};

/* ── Sub-components ──────────────────────────────────────────── */

const SectionLabel = ({ index, label }: { index: string; label: string }) => (
  <div className="font-mono text-xs uppercase tracking-widest text-foreground/50 mb-6">
    [{index}] {label}
  </div>
);

const StatBox = ({
  label,
  value,
  icon: Icon,
  accent,
  delay,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  accent?: boolean;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`flex flex-col gap-3 p-6 border-2 border-foreground ${accent ? 'bg-foreground text-background' : 'bg-background text-foreground'}`}
  >
    <Icon size={20} className={accent ? 'text-[#31EF07]' : 'text-primary'} />
    <div className={`font-clash text-5xl font-bold leading-none ${accent ? 'text-background' : 'text-foreground'}`}>
      {value}
    </div>
    <div className={`font-mono text-xs uppercase tracking-widest ${accent ? 'text-background/50' : 'text-foreground/50'}`}>
      {label}
    </div>
  </motion.div>
);

/* ══════════════════════════════════════════════════════════════
   PHARMACY PAGE
══════════════════════════════════════════════════════════════ */
const Pharmacy = () => {
  const [prescriptionId, setPrescriptionId] = useState('');
  const [patientId, setPatientId] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [validated, setValidated] = useState(false);
  const [validating, setValidating] = useState(false);

  const handleValidate = () => {
    if (!prescriptionId || !patientId || !doctorId) return;
    setValidating(true);
    setTimeout(() => {
      setValidating(false);
      setValidated(true);
    }, 1200);
  };

  const alertMedicines = medicines.filter((m) => m.status !== 'ADEQUATE');
  const criticalMedicines = medicines.filter((m) => m.status === 'CRITICAL');
  const lowMedicines = medicines.filter((m) => m.status === 'LOW');

  return (
    <div className="min-h-screen w-full bg-background">

      {/* ── HEADER ───────────────────────────────────────────── */}
      <section className="relative w-full bg-foreground text-background overflow-hidden">
        {/* Decorative vertical rules */}
        <div className="absolute top-0 left-12 w-[1px] h-full bg-background/10 pointer-events-none" />
        <div className="absolute top-0 right-12 w-[1px] h-full bg-background/10 pointer-events-none" />

        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-20 md:py-28 relative z-10">
          {/* Top meta row */}
          <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-background/40">
              <Link to="/" className="hover:text-[#31EF07] transition-colors">
                RedCherry HMS
              </Link>
              <ChevronRight size={12} />
              <span className="text-background/70">Pharmacy</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#31EF07]">
              <div className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
              OPERATIONAL
            </div>
          </div>

          {/* Giant title */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-clash text-[13vw] md:text-[10vw] lg:text-[8.5vw] font-bold uppercase leading-[0.82] tracking-[-0.04em] text-background mb-10"
          >
            PHARMACY
            <br />
            <span className="text-primary">&amp; DISPENSARY</span>
          </motion.h1>

          {/* Metadata row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap gap-8 border-t border-background/20 pt-8 font-mono text-xs uppercase tracking-widest"
          >
            <div className="flex flex-col gap-1">
              <span className="text-background/40">Department ID</span>
              <span className="text-background font-bold">DEPT-RX-004</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-background/40">Pharmacist on Duty</span>
              <span className="text-background font-bold">Dr. Meera Nair</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-background/40">System Status</span>
              <span className="text-[#31EF07] font-bold flex items-center gap-2">
                <Zap size={12} className="fill-[#31EF07]" />
                OPERATIONAL
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-background/40">Last Sync</span>
              <span className="text-background">2026-05-25 / 03:00 IST</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-background/40">Shift</span>
              <span className="text-background">NIGHT SHIFT — 00:00–08:00</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS ROW ────────────────────────────────────────── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <SectionLabel index="01" label="Today's Pharmacy Overview" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatBox label="Prescriptions Today" value={184} icon={FlaskConical} delay={0} />
            <StatBox label="Dispensed" value={156} icon={CheckCircle} accent delay={0.1} />
            <StatBox label="Pending" value={28} icon={Clock} delay={0.2} />
            <StatBox label="Low Stock Alerts" value={5} icon={AlertTriangle} delay={0.3} />
          </div>
        </div>
      </section>

      {/* ── PRESCRIPTION VALIDATION ──────────────────────────── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <SectionLabel index="02" label="Prescription Validation" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="border-2 border-foreground p-8 flex flex-col gap-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <Search size={18} className="text-primary" />
                <span className="font-clash text-2xl uppercase font-bold">Validate Prescription</span>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                  Prescription ID
                </label>
                <input
                  type="text"
                  value={prescriptionId}
                  onChange={(e) => { setPrescriptionId(e.target.value); setValidated(false); }}
                  placeholder="e.g. RX-2026-4491"
                  className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary placeholder:text-foreground/25 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                  Patient ID
                </label>
                <input
                  type="text"
                  value={patientId}
                  onChange={(e) => { setPatientId(e.target.value); setValidated(false); }}
                  placeholder="e.g. PT-2026-8812"
                  className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary placeholder:text-foreground/25 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-mono text-xs uppercase tracking-widest text-foreground/50">
                  Doctor ID
                </label>
                <input
                  type="text"
                  value={doctorId}
                  onChange={(e) => { setDoctorId(e.target.value); setValidated(false); }}
                  placeholder="e.g. DR-2026-0042"
                  className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary placeholder:text-foreground/25 transition-colors"
                />
              </div>

              <button
                onClick={handleValidate}
                disabled={validating}
                className="mt-2 w-full bg-[#31EF07] text-foreground font-clash text-xl uppercase font-bold py-4 flex items-center justify-center gap-3 hover:bg-[#22cc05] active:scale-[0.99] transition-all duration-200 disabled:opacity-60"
              >
                {validating ? (
                  <>
                    <RefreshCw size={18} className="animate-spin" />
                    VALIDATING...
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    VALIDATE PRESCRIPTION
                  </>
                )}
              </button>
            </motion.div>

            {/* Result panel — sample validated prescription always visible */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-4"
            >
              {/* Sample validated prescription */}
              <div className="border-2 border-foreground p-6 flex flex-col gap-5 bg-background relative overflow-hidden">
                {/* Watermark */}
                <div className="absolute -right-6 -bottom-4 font-clash text-[80px] font-bold text-foreground/5 leading-none pointer-events-none uppercase select-none">
                  SAMPLE
                </div>

                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-1">
                      Sample Prescription
                    </div>
                    <div className="font-clash text-2xl font-bold uppercase">RX-2026-4488</div>
                  </div>
                  <div className="bg-[#31EF07] text-foreground font-mono text-xs font-bold uppercase px-3 py-1.5 flex items-center gap-2">
                    <CheckCircle size={12} />
                    VALIDATED
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-foreground/40 uppercase tracking-widest block mb-0.5">Patient</span>
                    <span className="text-foreground font-bold">Kavya Reddy (PT-2026-7741)</span>
                  </div>
                  <div>
                    <span className="text-foreground/40 uppercase tracking-widest block mb-0.5">Doctor</span>
                    <span className="text-foreground font-bold">Dr. Anand Kumar (DR-2026-0031)</span>
                  </div>
                  <div>
                    <span className="text-foreground/40 uppercase tracking-widest block mb-0.5">Issue Date</span>
                    <span className="text-foreground">2026-05-25</span>
                  </div>
                  <div>
                    <span className="text-foreground/40 uppercase tracking-widest block mb-0.5">Valid Until</span>
                    <span className="text-foreground">2026-06-25</span>
                  </div>
                </div>

                <div className="border-t border-foreground/20 pt-4">
                  <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-3">
                    Prescribed Medicines
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between border border-foreground/20 p-3 bg-background/60">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-sm font-bold text-foreground">Warfarin 5mg</span>
                        <span className="font-mono text-xs text-foreground/50">
                          1 tablet · Once daily · 30 days
                        </span>
                      </div>
                      <span className="font-mono text-xs text-foreground/40">30 Tablets</span>
                    </div>
                    <div className="flex items-center justify-between border border-foreground/20 p-3 bg-background/60">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-sm font-bold text-foreground">Aspirin 75mg</span>
                        <span className="font-mono text-xs text-foreground/50">
                          1 tablet · Once daily · 30 days
                        </span>
                      </div>
                      <span className="font-mono text-xs text-foreground/40">30 Tablets</span>
                    </div>
                  </div>
                </div>

                {/* Drug interaction warning */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="border-2 border-yellow-500 bg-yellow-50 p-4 flex items-start gap-3"
                >
                  <AlertTriangle size={18} className="text-yellow-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-widest text-yellow-800 mb-1">
                      ⚠ Drug Interaction — WARNING
                    </div>
                    <p className="font-mono text-xs text-yellow-700 leading-relaxed">
                      <strong>Warfarin + Aspirin:</strong> Concurrent use significantly increases bleeding risk.
                      Monitor INR closely. Verify dose with prescribing physician before dispensing.
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Dynamic validated result */}
              {validated && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="border-2 border-[#31EF07] bg-[#31EF07]/5 p-5 flex items-center gap-4"
                >
                  <CheckCircle size={28} className="text-[#31EF07] flex-shrink-0" />
                  <div>
                    <div className="font-clash text-lg uppercase font-bold text-foreground">
                      Prescription Validated
                    </div>
                    <div className="font-mono text-xs text-foreground/60 mt-1">
                      {prescriptionId} · Patient {patientId} · Issued by {doctorId}
                    </div>
                    <div className="font-mono text-xs text-[#1a8a00] mt-1 font-bold uppercase">
                      ✓ Interaction Check: SAFE — Proceed to Dispensing
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STOCK ALERTS ─────────────────────────────────────── */}
      <section className="border-b-2 border-foreground">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <SectionLabel index="03" label="Stock Alerts" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Critical */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-2 border-red-500 bg-red-50 p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <XCircle size={20} className="text-red-600" />
                <span className="font-clash text-xl uppercase font-bold text-red-800">
                  Critical Stock ({criticalMedicines.length})
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {criticalMedicines.map((m) => (
                  <div
                    key={m.sku}
                    className="flex items-center justify-between bg-white border border-red-300 p-3"
                  >
                    <div>
                      <div className="font-mono text-sm font-bold text-foreground">{m.name}</div>
                      <div className="font-mono text-xs text-foreground/50">
                        {m.sku} · Only {m.stock} {m.unit} left
                      </div>
                    </div>
                    <button className="bg-foreground text-background font-mono text-xs uppercase px-3 py-2 hover:bg-primary transition-colors flex items-center gap-1.5">
                      <ShoppingCart size={12} />
                      Reorder
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Low */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="border-2 border-yellow-500 bg-yellow-50 p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <AlertTriangle size={20} className="text-yellow-700" />
                <span className="font-clash text-xl uppercase font-bold text-yellow-800">
                  Low Stock ({lowMedicines.length})
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {lowMedicines.map((m) => (
                  <div
                    key={m.sku}
                    className="flex items-center justify-between bg-white border border-yellow-300 p-3"
                  >
                    <div>
                      <div className="font-mono text-sm font-bold text-foreground">{m.name}</div>
                      <div className="font-mono text-xs text-foreground/50">
                        {m.sku} · {m.stock} {m.unit} remaining (reorder at {m.reorderLevel})
                      </div>
                    </div>
                    <button className="bg-foreground text-background font-mono text-xs uppercase px-3 py-2 hover:bg-primary transition-colors flex items-center gap-1.5">
                      <ShoppingCart size={12} />
                      Reorder
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MEDICINE INVENTORY ───────────────────────────────── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <SectionLabel index="04" label="Medicine Inventory" />
              <h2 className="font-clash text-4xl md:text-5xl uppercase font-bold leading-none -mt-2">
                DRUG INVENTORY
              </h2>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-widest">
              <span className="text-foreground/40">{medicines.length} medicines tracked</span>
              <button className="border-2 border-foreground px-4 py-2 hover:bg-foreground hover:text-background transition-colors flex items-center gap-2">
                <Package size={14} />
                Export
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-x-auto border-2 border-foreground"
          >
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="bg-foreground text-background">
                  {['Medicine Name', 'Category', 'SKU', 'Stock', 'Unit', 'Reorder Lvl', 'Status', 'Expiry', 'Action'].map(
                    (col) => (
                      <th
                        key={col}
                        className="font-mono text-xs uppercase tracking-widest text-left px-4 py-4 border-r border-background/10 last:border-r-0 whitespace-nowrap"
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {medicines.map((med, i) => (
                  <motion.tr
                    key={med.sku}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    className={`border-b border-foreground/15 last:border-b-0 hover:bg-foreground/5 transition-colors ${rowBorderStyles[med.status]}`}
                  >
                    <td className="px-4 py-3 font-mono text-sm font-bold text-foreground whitespace-nowrap">
                      {med.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/60 whitespace-nowrap">
                      {med.category}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/50 whitespace-nowrap">
                      {med.sku}
                    </td>
                    <td className="px-4 py-3 font-clash text-xl font-bold text-foreground whitespace-nowrap">
                      {med.stock}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/50 whitespace-nowrap">
                      {med.unit}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/50 whitespace-nowrap">
                      {med.reorderLevel}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`font-mono text-[10px] font-bold uppercase px-2 py-1 ${stockStatusStyles[med.status]}`}>
                        {med.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/50 whitespace-nowrap">
                      {med.expiry}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button className="font-mono text-xs uppercase px-3 py-1.5 border border-foreground/30 hover:bg-foreground hover:text-background transition-colors flex items-center gap-1">
                        <ArrowRight size={11} />
                        Detail
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── ORDER MANAGEMENT ─────────────────────────────────── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <SectionLabel index="05" label="Supplier Orders" />
              <h2 className="font-clash text-4xl md:text-5xl uppercase font-bold leading-none -mt-2">
                ORDER MANAGEMENT
              </h2>
            </div>
            <button className="border-2 border-foreground px-5 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors flex items-center gap-2">
              <Truck size={14} />
              New Purchase Order
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-x-auto border-2 border-foreground"
          >
            <table className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr className="bg-foreground text-background">
                  {['Order ID', 'Supplier', 'Medicine', 'Quantity', 'Status', 'Expected Date', 'Action'].map(
                    (col) => (
                      <th
                        key={col}
                        className="font-mono text-xs uppercase tracking-widest text-left px-4 py-4 border-r border-background/10 last:border-r-0 whitespace-nowrap"
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {orders.map((order, i) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                    className="border-b border-foreground/15 last:border-b-0 hover:bg-foreground/5 transition-colors"
                  >
                    <td className="px-4 py-3 font-mono text-sm font-bold text-foreground whitespace-nowrap">
                      {order.id}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/70 whitespace-nowrap">
                      {order.supplier}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/70">
                      {order.medicine}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold text-foreground whitespace-nowrap">
                      {order.quantity}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`font-mono text-[10px] font-bold uppercase px-2 py-1 ${orderStatusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/50 whitespace-nowrap">
                      {order.expectedDate}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button className="font-mono text-xs uppercase px-3 py-1.5 border border-foreground/30 hover:bg-foreground hover:text-background transition-colors flex items-center gap-1">
                        <ArrowRight size={11} />
                        Track
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* ── DISPENSING QUEUE ─────────────────────────────────── */}
      <section className="border-b-2 border-foreground bg-background">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-12">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <SectionLabel index="06" label="Dispensing Queue" />
              <h2 className="font-clash text-4xl md:text-5xl uppercase font-bold leading-none -mt-2">
                DISPENSING QUEUE
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#31EF07] uppercase">
                <div className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
                {dispensingQueue.length} Awaiting
              </div>
              <button className="border-2 border-foreground px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors flex items-center gap-2">
                <RefreshCw size={13} />
                Refresh
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-x-auto border-2 border-foreground"
          >
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-foreground text-background">
                  {['Queue No.', 'Patient Name', 'Prescription ID', 'Medicines', 'Priority', 'Action'].map(
                    (col) => (
                      <th
                        key={col}
                        className="font-mono text-xs uppercase tracking-widest text-left px-4 py-4 border-r border-background/10 last:border-r-0 whitespace-nowrap"
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {dispensingQueue.map((item, i) => (
                  <motion.tr
                    key={item.queueNo}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.07 }}
                    className={`border-b border-foreground/15 last:border-b-0 hover:bg-foreground/5 transition-colors ${
                      item.priority === 'URGENT' ? 'border-l-4 border-l-red-500' : item.priority === 'HIGH' ? 'border-l-4 border-l-orange-400' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-clash text-2xl font-bold text-primary whitespace-nowrap">
                      {item.queueNo}
                    </td>
                    <td className="px-4 py-3 font-mono text-sm font-bold text-foreground whitespace-nowrap">
                      {item.patient}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-foreground/60 whitespace-nowrap">
                      {item.prescriptionId}
                    </td>
                    <td className="px-4 py-3 font-clash text-xl font-bold text-foreground whitespace-nowrap">
                      {item.medicineCount}
                      <span className="font-mono text-xs text-foreground/40 ml-1">items</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`font-mono text-[10px] font-bold uppercase px-2 py-1 ${priorityStyles[item.priority]}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button className="bg-[#31EF07] text-foreground font-mono text-xs uppercase font-bold px-4 py-2 hover:bg-[#22cc05] active:scale-95 transition-all flex items-center gap-2">
                        <Pill size={12} />
                        DISPENSE
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Queue summary bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-4 border-2 border-foreground bg-foreground text-background px-6 py-4 flex items-center justify-between flex-wrap gap-4"
          >
            <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
              <span className="flex items-center gap-2 text-red-400">
                <div className="size-2 bg-red-400 rounded-full" />
                {dispensingQueue.filter((d) => d.priority === 'URGENT').length} Urgent
              </span>
              <span className="flex items-center gap-2 text-orange-400">
                <div className="size-2 bg-orange-400 rounded-full" />
                {dispensingQueue.filter((d) => d.priority === 'HIGH').length} High
              </span>
              <span className="flex items-center gap-2 text-background/50">
                <div className="size-2 bg-background/50 rounded-full" />
                {dispensingQueue.filter((d) => d.priority === 'NORMAL').length} Normal
              </span>
            </div>
            <div className="font-mono text-xs text-background/40">
              EST. CLEARANCE: 42 MINUTES
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SYSTEM STATUS STRIP ──────────────────────────────── */}
      <section className="bg-foreground text-background border-b-2 border-foreground overflow-hidden">
        <div className="flex items-center gap-0 divide-x divide-background/10">
          {[
            { label: 'Pharmacy System', value: 'ONLINE', color: 'text-[#31EF07]' },
            { label: 'Drug DB Sync', value: 'LIVE', color: 'text-[#31EF07]' },
            { label: 'Controlled Substances', value: 'LOCKED', color: 'text-primary' },
            { label: 'Prescription Engine', value: 'ACTIVE', color: 'text-[#31EF07]' },
            { label: 'Stock Monitor', value: 'RUNNING', color: 'text-[#31EF07]' },
            { label: 'Cold Chain', value: '4.2°C', color: 'text-background' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-1 px-6 py-5 flex-1 min-w-[140px]">
              <span className="font-mono text-[10px] uppercase tracking-widest text-background/40">
                {item.label}
              </span>
              <span className={`font-mono text-xs font-bold uppercase ${item.color}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── GHOST WATERMARK SECTION ───────────────────────────── */}
      <section className="bg-background py-20 px-6 md:px-12 border-b-2 border-foreground overflow-hidden relative">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span className="font-clash font-bold text-[15vw] text-foreground/5 uppercase tracking-tighter whitespace-nowrap leading-none select-none">
            RX DEPT-004
          </span>
        </div>
        <div className="max-w-[1800px] mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-foreground/40 mb-3">
              RedCherry Hospital · Pharmacy &amp; Dispensary
            </div>
            <h3 className="font-clash text-5xl md:text-7xl uppercase font-bold leading-none">
              DEPT-RX-004
            </h3>
            <p className="font-mono text-sm text-foreground/50 mt-4 max-w-md leading-relaxed">
              Safe, accurate and efficient drug dispensing. Every prescription validated. Every patient protected.
            </p>
          </div>
          <Link
            to="/"
            className="group flex items-center gap-4 bg-primary text-background px-8 py-5 font-clash text-xl uppercase font-bold hover:bg-[#31EF07] hover:text-foreground transition-colors duration-300"
          >
            Back to Dashboard
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={22} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pharmacy;
