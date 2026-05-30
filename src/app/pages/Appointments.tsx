import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Star,
  Clock,
  DollarSign,
  ChevronRight,
  Calendar,
  User,
  Phone,
  Mail,
  FileText,
  Shield,
  CheckCircle,
  XCircle,
  Activity,
  Stethoscope,
  Filter,
  ArrowRight,
  BadgeCheck,
  AlertCircle,
  Tv2,
} from "lucide-react";
import Footer from "../components/Footer";

// ─── Types ───────────────────────────────────────────────────────────────────

type Specialty =
  | "ALL"
  | "CARDIOLOGY"
  | "NEUROLOGY"
  | "PEDIATRICS"
  | "SURGERY"
  | "RADIOLOGY"
  | "GENERAL";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyKey: Specialty;
  qualifications: string;
  experience: number;
  rating: number;
  availableSlots: number;
  fee: number;
  initials: string;
}

interface TimeSlot {
  time: string;
  booked: boolean;
}

interface Appointment {
  id: string;
  doctor: string;
  date: string;
  time: string;
  status: "CONFIRMED" | "PENDING" | "COMPLETED";
}

// ─── Static Data ─────────────────────────────────────────────────────────────

const DOCTORS: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Rajan Kumar",
    specialty: "Cardiologist",
    specialtyKey: "CARDIOLOGY",
    qualifications: "MBBS MD DM",
    experience: 15,
    rating: 4.9,
    availableSlots: 6,
    fee: 150,
    initials: "RK",
  },
  {
    id: "d2",
    name: "Dr. Priya Sharma",
    specialty: "Neurologist",
    specialtyKey: "NEUROLOGY",
    qualifications: "MBBS MD DM",
    experience: 12,
    rating: 4.8,
    availableSlots: 4,
    fee: 180,
    initials: "PS",
  },
  {
    id: "d3",
    name: "Dr. Arjun Mehta",
    specialty: "Pediatrician",
    specialtyKey: "PEDIATRICS",
    qualifications: "MBBS DCH",
    experience: 8,
    rating: 4.7,
    availableSlots: 8,
    fee: 120,
    initials: "AM",
  },
  {
    id: "d4",
    name: "Dr. Sarah Williams",
    specialty: "General Surgery",
    specialtyKey: "SURGERY",
    qualifications: "MS FRCS",
    experience: 20,
    rating: 4.9,
    availableSlots: 3,
    fee: 200,
    initials: "SW",
  },
  {
    id: "d5",
    name: "Dr. Liu Chen",
    specialty: "Radiologist",
    specialtyKey: "RADIOLOGY",
    qualifications: "MBBS MD",
    experience: 10,
    rating: 4.6,
    availableSlots: 10,
    fee: 130,
    initials: "LC",
  },
  {
    id: "d6",
    name: "Dr. Amelia Hart",
    specialty: "General Physician",
    specialtyKey: "GENERAL",
    qualifications: "MBBS MD",
    experience: 7,
    rating: 4.8,
    availableSlots: 12,
    fee: 100,
    initials: "AH",
  },
];

const TIME_SLOTS: TimeSlot[] = [
  { time: "09:00", booked: false },
  { time: "09:30", booked: true },
  { time: "10:00", booked: false },
  { time: "10:30", booked: true },
  { time: "11:00", booked: false },
  { time: "11:30", booked: false },
  { time: "14:00", booked: true },
  { time: "14:30", booked: false },
  { time: "15:00", booked: false },
  { time: "15:30", booked: true },
  { time: "16:00", booked: false },
  { time: "16:30", booked: false },
];

const EXISTING_APPOINTMENTS: Appointment[] = [
  {
    id: "RC-APT-2026-0799",
    doctor: "Dr. Priya Sharma",
    date: "22 May 2026",
    time: "10:00 AM",
    status: "COMPLETED",
  },
  {
    id: "RC-APT-2026-0821",
    doctor: "Dr. Rajan Kumar",
    date: "28 May 2026",
    time: "11:30 AM",
    status: "CONFIRMED",
  },
  {
    id: "RC-APT-2026-0834",
    doctor: "Dr. Amelia Hart",
    date: "02 Jun 2026",
    time: "09:00 AM",
    status: "PENDING",
  },
];

const SPECIALTIES: Specialty[] = [
  "ALL",
  "CARDIOLOGY",
  "NEUROLOGY",
  "PEDIATRICS",
  "SURGERY",
  "RADIOLOGY",
  "GENERAL",
];

const BOOKING_STEPS = [
  { n: 1, label: "SELECT DOCTOR" },
  { n: 2, label: "CHOOSE TIME" },
  { n: 3, label: "PATIENT INFO" },
  { n: 4, label: "CONFIRM" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function generateAppointmentId() {
  const num = Math.floor(800 + Math.random() * 200);
  return `RC-APT-2026-0${num}`;
}

function StatusBadge({ status }: { status: Appointment["status"] }) {
  const cfg = {
    CONFIRMED: { color: "bg-[#31EF07] text-foreground", icon: CheckCircle },
    PENDING: { color: "bg-yellow-300 text-foreground", icon: AlertCircle },
    COMPLETED: { color: "bg-foreground text-background", icon: BadgeCheck },
  }[status];

  const Icon = cfg.icon;

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-mono font-bold border-2 border-foreground ${cfg.color}`}
    >
      <Icon size={11} />
      {status}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Appointments() {
  // Step state (1-4)
  const [currentStep, setCurrentStep] = useState(1);

  // Step 1 – Doctor selection
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<Specialty>("ALL");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Step 2 – Time slot
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  // Step 3 – Patient info
  const [patientInfo, setPatientInfo] = useState({
    fullName: "",
    patientId: "",
    dob: "",
    phone: "",
    email: "",
    reason: "",
    insuranceProvider: "",
    insuranceId: "",
    appointmentType: "IN-PERSON" as "IN-PERSON" | "TELEMEDICINE",
  });

  // Confirmation
  const [appointmentId] = useState(generateAppointmentId);
  const [confirmed, setConfirmed] = useState(false);

  // ── Filtered doctors ──────────────────────────────────────────────────────
  const filteredDoctors = DOCTORS.filter((d) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "ALL" || d.specialtyKey === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  // ── Handlers ──────────────────────────────────────────────────────────────
  function handleSelectDoctor(doctor: Doctor) {
    setSelectedDoctor(doctor);
    setSelectedSlot(null);
    setCurrentStep(2);
    window.scrollTo({ top: 300, behavior: "smooth" });
  }

  function handleSelectSlot(time: string) {
    setSelectedSlot(time);
    setCurrentStep(3);
  }

  function handlePatientInfoChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setPatientInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleProceedToConfirm(e: React.FormEvent) {
    e.preventDefault();
    setCurrentStep(4);
  }

  function handleConfirmBooking() {
    setConfirmed(true);
  }

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background font-general">
      {/* ── 1. PAGE HEADER ─────────────────────────────────────────────────── */}
      <section className="bg-foreground text-background border-b-4 border-foreground overflow-hidden relative">
        {/* Decorative grid lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute top-0 bottom-0 border-l border-background"
              style={{ left: `${(i + 1) * 16.66}%` }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 py-12 relative z-10">
          {/* System label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary text-background font-mono text-xs px-3 py-1 border-2 border-primary tracking-widest">
              REDCHERRY HMS
            </span>
            <span className="font-mono text-xs text-background/60 tracking-widest">
              v2.6.0 // OPD MODULE
            </span>
          </div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-clash text-5xl md:text-7xl uppercase tracking-tight text-background leading-none mb-6"
          >
            APPOINTMENT
            <br />
            <span className="text-primary">BOOKING</span> SYSTEM
          </motion.h1>

          {/* Metadata row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-0 border-2 border-background/40 w-fit"
          >
            {[
              { label: "DEPT", value: "OPD" },
              { label: "AVAILABLE SLOTS TODAY", value: "24" },
              { label: "NEXT AVAILABLE", value: "09:30 AM" },
            ].map((item, i) => (
              <div
                key={i}
                className="px-5 py-3 border-r-2 border-background/40 last:border-r-0"
              >
                <p className="font-mono text-xs text-background/50 tracking-widest uppercase">
                  {item.label}
                </p>
                <p className="font-clash text-xl text-background">{item.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom ticker */}
        <div className="bg-primary border-t-2 border-primary overflow-hidden">
          <div className="flex gap-12 font-mono text-xs text-background py-2 px-4 tracking-widest animate-pulse">
            <span>◆ ONLINE BOOKING ACTIVE</span>
            <span>◆ COVID-19 PROTOCOLS IN EFFECT</span>
            <span>◆ EMERGENCY: DIAL 108</span>
            <span>◆ VISITING HOURS: 10AM – 7PM</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* ── 2. BOOKING STEPS INDICATOR ─────────────────────────────────────── */}
        <section>
          <div className="border-2 border-foreground overflow-hidden">
            <div className="grid grid-cols-4">
              {BOOKING_STEPS.map((step, i) => {
                const isActive = currentStep === step.n;
                const isDone = currentStep > step.n;
                return (
                  <div
                    key={step.n}
                    className={`relative flex flex-col sm:flex-row items-center justify-center gap-2 px-4 py-4 border-r-2 border-foreground last:border-r-0 transition-colors duration-300 ${
                      isActive
                        ? "bg-foreground text-background"
                        : isDone
                        ? "bg-[#31EF07] text-foreground"
                        : "bg-background text-foreground/40"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-8 h-8 border-2 font-clash text-sm shrink-0 ${
                        isActive
                          ? "border-background text-background"
                          : isDone
                          ? "border-foreground text-foreground"
                          : "border-foreground/30 text-foreground/40"
                      }`}
                    >
                      {isDone ? <CheckCircle size={16} /> : step.n}
                    </span>
                    <span className="font-mono text-xs tracking-widest text-center hidden sm:block">
                      {step.label}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-center block sm:hidden">
                      {step.label}
                    </span>
                    {/* Arrow */}
                    {i < BOOKING_STEPS.length - 1 && (
                      <ChevronRight
                        size={14}
                        className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:block opacity-40"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 3. DOCTOR SEARCH & FILTER ──────────────────────────────────────── */}
        <section>
          <div className="border-2 border-foreground">
            {/* Section header */}
            <div className="bg-foreground px-6 py-4 flex items-center gap-3">
              <Stethoscope size={18} className="text-background" />
              <span className="font-clash text-xl text-background uppercase tracking-wide">
                Step 01 — Select Doctor
              </span>
            </div>

            <div className="p-6 space-y-5">
              {/* Search + filter row */}
              <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50"
                  />
                  <input
                    type="text"
                    placeholder="Search doctors by name or specialty..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-background border-2 border-foreground pl-10 pr-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary"
                  />
                </div>

                {/* Filter icon label */}
                <div className="flex items-center gap-2 font-mono text-xs text-foreground/60 tracking-widest">
                  <Filter size={14} />
                  FILTER BY
                </div>
              </div>

              {/* Specialty filter buttons */}
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((spec) => (
                  <motion.button
                    key={spec}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`font-mono text-xs tracking-widest px-4 py-2 border-2 border-foreground transition-colors duration-200 ${
                      selectedSpecialty === spec
                        ? "bg-foreground text-background"
                        : "bg-background text-foreground hover:bg-foreground/10"
                    }`}
                  >
                    {spec}
                  </motion.button>
                ))}
              </div>

              {/* Doctor Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence mode="popLayout">
                  {filteredDoctors.map((doctor) => (
                    <motion.div
                      key={doctor.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.2 }}
                      className={`border-2 border-foreground p-5 flex flex-col gap-4 bg-background hover:bg-foreground/5 transition-colors duration-200 ${
                        selectedDoctor?.id === doctor.id
                          ? "ring-4 ring-[#31EF07] ring-inset"
                          : ""
                      }`}
                    >
                      {/* Top row: avatar + info */}
                      <div className="flex items-start gap-4">
                        {/* Initials circle */}
                        <div className="w-14 h-14 border-2 border-foreground bg-foreground text-background flex items-center justify-center font-clash text-lg shrink-0">
                          {doctor.initials}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="font-clash text-base uppercase tracking-wide text-foreground truncate">
                            {doctor.name}
                          </h3>
                          <p className="font-mono text-xs text-primary tracking-widest">
                            {doctor.specialty.toUpperCase()}
                          </p>
                          <p className="font-mono text-xs text-foreground/50 mt-0.5">
                            {doctor.qualifications}
                          </p>
                        </div>
                      </div>

                      {/* Stats grid */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-foreground/30 px-3 py-2">
                          <p className="font-mono text-[10px] text-foreground/50 uppercase tracking-widest">
                            Experience
                          </p>
                          <p className="font-clash text-sm text-foreground">
                            {doctor.experience} YRS
                          </p>
                        </div>
                        <div className="border border-foreground/30 px-3 py-2">
                          <p className="font-mono text-[10px] text-foreground/50 uppercase tracking-widest">
                            Rating
                          </p>
                          <p className="font-clash text-sm text-foreground flex items-center gap-1">
                            <Star size={12} className="text-yellow-500 fill-yellow-500" />
                            {doctor.rating}
                          </p>
                        </div>
                      </div>

                      {/* Availability + fee */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 bg-[#31EF07] text-foreground font-mono text-xs px-3 py-1 border-2 border-foreground tracking-widest">
                          <Activity size={11} />
                          {doctor.availableSlots} SLOTS TODAY
                        </span>
                        <span className="font-clash text-lg text-foreground flex items-center gap-1">
                          <DollarSign size={14} />
                          {doctor.fee}
                        </span>
                      </div>

                      {/* Book button */}
                      <motion.button
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => handleSelectDoctor(doctor)}
                        className="w-full bg-primary text-background font-clash uppercase tracking-widest py-3 text-sm border-2 border-primary hover:bg-foreground hover:border-foreground transition-colors duration-200 flex items-center justify-center gap-2"
                      >
                        Book Appointment
                        <ArrowRight size={15} />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {filteredDoctors.length === 0 && (
                  <div className="col-span-full border-2 border-dashed border-foreground/30 py-16 text-center">
                    <XCircle size={32} className="mx-auto mb-3 text-foreground/30" />
                    <p className="font-mono text-sm text-foreground/50 tracking-widest">
                      NO DOCTORS MATCH YOUR SEARCH
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. TIME SLOT SELECTOR ──────────────────────────────────────────── */}
        <AnimatePresence>
          {currentStep >= 2 && selectedDoctor && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <div className="border-2 border-foreground">
                {/* Section header */}
                <div className="bg-foreground px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock size={18} className="text-background" />
                    <span className="font-clash text-xl text-background uppercase tracking-wide">
                      Step 02 — Choose Time
                    </span>
                  </div>
                  <span className="font-mono text-xs text-background/60 tracking-widest">
                    {selectedDoctor.name.toUpperCase()}
                  </span>
                </div>

                <div className="p-6 space-y-5">
                  {/* Date selector display */}
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-foreground/60" />
                    <span className="font-mono text-sm text-foreground/70 tracking-widest">
                      DATE: MON, 26 MAY 2026
                    </span>
                  </div>

                  {/* Legend */}
                  <div className="flex flex-wrap gap-4">
                    {[
                      { color: "bg-background border-foreground", label: "AVAILABLE" },
                      { color: "bg-foreground/20 border-foreground/30", label: "BOOKED" },
                      { color: "bg-primary border-primary", label: "SELECTED" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 border-2 ${item.color}`}
                        />
                        <span className="font-mono text-xs text-foreground/60 tracking-widest">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Slots grid */}
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = selectedSlot === slot.time;
                      return (
                        <motion.button
                          key={slot.time}
                          whileTap={!slot.booked ? { scale: 0.95 } : {}}
                          disabled={slot.booked}
                          onClick={() => !slot.booked && handleSelectSlot(slot.time)}
                          className={`py-3 border-2 font-mono text-sm tracking-widest transition-colors duration-200 ${
                            slot.booked
                              ? "bg-foreground/10 border-foreground/20 text-foreground/30 cursor-not-allowed line-through"
                              : isSelected
                              ? "bg-primary border-primary text-background"
                              : "bg-background border-foreground text-foreground hover:bg-foreground hover:text-background"
                          }`}
                        >
                          {slot.time}
                          {slot.booked && (
                            <span className="block text-[9px] tracking-widest mt-0.5">
                              BOOKED
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </div>

                  {selectedSlot && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="bg-[#31EF07] border-2 border-foreground px-5 py-3 flex items-center gap-3"
                    >
                      <CheckCircle size={18} />
                      <span className="font-mono text-sm tracking-widest text-foreground">
                        SLOT SELECTED: {selectedSlot} — MON, 26 MAY 2026
                      </span>
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── 5. PATIENT INFORMATION FORM ────────────────────────────────────── */}
        <AnimatePresence>
          {currentStep >= 3 && selectedSlot && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              <div className="border-2 border-foreground">
                {/* Section header */}
                <div className="bg-foreground px-6 py-4 flex items-center gap-3">
                  <User size={18} className="text-background" />
                  <span className="font-clash text-xl text-background uppercase tracking-wide">
                    Step 03 — Patient Information
                  </span>
                </div>

                <form onSubmit={handleProceedToConfirm} className="p-6 space-y-6">
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <User size={12} /> Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        name="fullName"
                        value={patientInfo.fullName}
                        onChange={handlePatientInfoChange}
                        placeholder="Enter full name"
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <FileText size={12} /> Patient ID / NEW PATIENT
                      </label>
                      <input
                        type="text"
                        name="patientId"
                        value={patientInfo.patientId}
                        onChange={handlePatientInfoChange}
                        placeholder="RC-PT-XXXX or leave blank for new"
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <Calendar size={12} /> Date of Birth *
                      </label>
                      <input
                        required
                        type="date"
                        name="dob"
                        value={patientInfo.dob}
                        onChange={handlePatientInfoChange}
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <Phone size={12} /> Phone Number *
                      </label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={patientInfo.phone}
                        onChange={handlePatientInfoChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                      <Mail size={12} /> Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={patientInfo.email}
                      onChange={handlePatientInfoChange}
                      placeholder="patient@example.com"
                      className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                    />
                  </div>

                  {/* Reason */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                      <FileText size={12} /> Reason for Visit *
                    </label>
                    <textarea
                      required
                      name="reason"
                      value={patientInfo.reason}
                      onChange={handlePatientInfoChange}
                      placeholder="Briefly describe your symptoms or reason for the appointment..."
                      rows={4}
                      className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary resize-none"
                    />
                  </div>

                  {/* Row 4 – Insurance */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <Shield size={12} /> Insurance Provider
                      </label>
                      <input
                        type="text"
                        name="insuranceProvider"
                        value={patientInfo.insuranceProvider}
                        onChange={handlePatientInfoChange}
                        placeholder="e.g. Star Health, HDFC ERGO"
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                        <FileText size={12} /> Insurance ID
                      </label>
                      <input
                        type="text"
                        name="insuranceId"
                        value={patientInfo.insuranceId}
                        onChange={handlePatientInfoChange}
                        placeholder="Policy / Member ID"
                        className="bg-background border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>

                  {/* Appointment Type */}
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs tracking-widest text-foreground/60 uppercase flex items-center gap-2">
                      <Tv2 size={12} /> Appointment Type *
                    </label>
                    <div className="flex gap-0 border-2 border-foreground w-fit">
                      {(["IN-PERSON", "TELEMEDICINE"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setPatientInfo((prev) => ({
                              ...prev,
                              appointmentType: type,
                            }))
                          }
                          className={`px-6 py-3 font-mono text-xs tracking-widest border-r-2 border-foreground last:border-r-0 transition-colors duration-200 ${
                            patientInfo.appointmentType === type
                              ? "bg-foreground text-background"
                              : "bg-background text-foreground hover:bg-foreground/10"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-background font-clash uppercase tracking-widest py-4 text-base border-2 border-primary hover:bg-foreground hover:border-foreground transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    Proceed to Confirmation
                    <ArrowRight size={18} />
                  </motion.button>
                </form>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── 6. CONFIRMATION PANEL ──────────────────────────────────────────── */}
        <AnimatePresence>
          {currentStep >= 4 && selectedDoctor && selectedSlot && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="border-2 border-foreground">
                {/* Section header */}
                <div className="bg-primary px-6 py-4 flex items-center gap-3">
                  <CheckCircle size={18} className="text-background" />
                  <span className="font-clash text-xl text-background uppercase tracking-wide">
                    Step 04 — Confirm Booking
                  </span>
                </div>

                <div className="p-6">
                  <AnimatePresence mode="wait">
                    {confirmed ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="border-2 border-[#31EF07] bg-[#31EF07]/10 p-10 text-center space-y-4"
                      >
                        <CheckCircle
                          size={56}
                          className="text-[#31EF07] mx-auto"
                          strokeWidth={1.5}
                        />
                        <h2 className="font-clash text-4xl uppercase text-foreground">
                          Booking Confirmed!
                        </h2>
                        <p className="font-mono text-sm text-foreground/70 tracking-widest">
                          YOUR APPOINTMENT HAS BEEN SUCCESSFULLY BOOKED
                        </p>
                        <div className="inline-block border-2 border-foreground bg-foreground text-background font-mono text-lg px-8 py-4 tracking-widest">
                          {appointmentId}
                        </div>
                        <p className="font-mono text-xs text-foreground/50 tracking-widest">
                          A CONFIRMATION WILL BE SENT TO {patientInfo.email || "YOUR EMAIL"}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div key="summary" className="space-y-6">
                        {/* Summary grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { label: "DOCTOR", value: selectedDoctor.name },
                            { label: "SPECIALTY", value: selectedDoctor.specialty },
                            { label: "DATE", value: "Mon, 26 May 2026" },
                            { label: "TIME", value: `${selectedSlot} (${patientInfo.appointmentType})` },
                            {
                              label: "CONSULTATION FEE",
                              value: `$${selectedDoctor.fee}.00`,
                            },
                            {
                              label: "PATIENT NAME",
                              value: patientInfo.fullName || "—",
                            },
                            { label: "PHONE", value: patientInfo.phone || "—" },
                            {
                              label: "APPOINTMENT ID",
                              value: appointmentId,
                            },
                          ].map((item) => (
                            <div
                              key={item.label}
                              className="border-2 border-foreground flex"
                            >
                              <div className="bg-foreground text-background px-4 py-3 font-mono text-xs tracking-widest w-44 shrink-0 flex items-center">
                                {item.label}
                              </div>
                              <div className="px-4 py-3 font-clash text-sm text-foreground flex items-center">
                                {item.value}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Fee notice */}
                        <div className="bg-yellow-50 border-2 border-foreground px-5 py-3 flex items-start gap-3">
                          <AlertCircle size={18} className="text-foreground shrink-0 mt-0.5" />
                          <p className="font-mono text-xs text-foreground/70 tracking-wide leading-relaxed">
                            PAYMENT IS DUE AT THE CLINIC. PLEASE ARRIVE 10 MINUTES BEFORE YOUR SCHEDULED TIME.
                            CANCELLATIONS MUST BE MADE 24 HOURS IN ADVANCE.
                          </p>
                        </div>

                        {/* Confirm button */}
                        <motion.button
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={handleConfirmBooking}
                          className="w-full bg-primary text-background font-clash uppercase tracking-widest py-5 text-lg border-2 border-primary hover:bg-foreground hover:border-foreground transition-colors duration-200 flex items-center justify-center gap-3"
                        >
                          <BadgeCheck size={22} />
                          Confirm Booking — {appointmentId}
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ── 7. UPCOMING APPOINTMENTS LIST ──────────────────────────────────── */}
        <section>
          <div className="border-2 border-foreground">
            {/* Section header */}
            <div className="bg-foreground px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-background" />
                <span className="font-clash text-xl text-background uppercase tracking-wide">
                  Upcoming Appointments
                </span>
              </div>
              <span className="bg-[#31EF07] text-foreground font-mono text-xs px-3 py-1 border-2 border-[#31EF07] tracking-widest">
                {EXISTING_APPOINTMENTS.length} RECORDS
              </span>
            </div>

            {/* Table – desktop */}
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-foreground">
                    {["APPT ID", "DOCTOR", "DATE", "TIME", "STATUS"].map(
                      (col) => (
                        <th
                          key={col}
                          className="px-6 py-3 text-left font-mono text-xs tracking-widest text-foreground/60 border-r-2 border-foreground/20 last:border-r-0"
                        >
                          {col}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {EXISTING_APPOINTMENTS.map((appt, i) => (
                    <motion.tr
                      key={appt.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="border-b border-foreground/10 hover:bg-foreground/5 transition-colors"
                    >
                      <td className="px-6 py-4 font-mono text-xs text-primary tracking-widest">
                        {appt.id}
                      </td>
                      <td className="px-6 py-4 font-clash text-sm text-foreground uppercase">
                        {appt.doctor}
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-foreground/70">
                        {appt.date}
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-foreground/70">
                        {appt.time}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={appt.status} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table – mobile cards */}
            <div className="md:hidden divide-y-2 divide-foreground">
              {EXISTING_APPOINTMENTS.map((appt, i) => (
                <motion.div
                  key={appt.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-primary tracking-widest">
                      {appt.id}
                    </span>
                    <StatusBadge status={appt.status} />
                  </div>
                  <p className="font-clash text-sm uppercase text-foreground">
                    {appt.doctor}
                  </p>
                  <div className="flex gap-4 font-mono text-xs text-foreground/60">
                    <span>{appt.date}</span>
                    <span>{appt.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <Footer />
    </div>
  );
}
