import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Calendar,
  FileText,
  Download,
  Video,
  Shield,
  Pill,
  Clock,
  LogIn,
  UserPlus,
  ChevronRight,
  Activity,
  AlertCircle,
} from "lucide-react";
import Footer from "../components/Footer";
import { AnimatedStepper, Step } from "../components/AnimatedStepper";

/* ─────────────────────────── types ─────────────────────────── */
type AuthTab = "login" | "register";
type View = "auth" | "dashboard";

/* ─────────────────────── sample data ───────────────────────── */
const APPOINTMENTS = [
  {
    date: "30 May 2026",
    time: "10:30 AM",
    doctor: "Dr. Arjun Mehta",
    department: "Cardiology",
    status: "CONFIRMED",
  },
  {
    date: "12 Jun 2026",
    time: "02:00 PM",
    doctor: "Dr. Priya Sharma",
    department: "General Medicine",
    status: "PENDING",
  },
  {
    date: "25 Jun 2026",
    time: "11:00 AM",
    doctor: "Dr. Rahul Nair",
    department: "Radiology",
    status: "CONFIRMED",
  },
];

const MEDICAL_HISTORY = [
  {
    icon: <Activity size={20} />,
    condition: "Hypertension",
    year: "2022",
    detail: "Managed with medication. Regular monitoring required.",
    tag: "CHRONIC",
  },
  {
    icon: <AlertCircle size={20} />,
    condition: "Appendectomy Surgery",
    year: "2023",
    detail: "Laparoscopic surgery performed at RedCherry. Full recovery.",
    tag: "RESOLVED",
  },
  {
    icon: <Pill size={20} />,
    condition: "Current Medications",
    year: "2026",
    detail: "3 active prescriptions on record.",
    tag: "ACTIVE",
  },
];

const PRESCRIPTIONS = [
  {
    name: "Amlodipine",
    dosage: "5mg",
    frequency: "Once daily — morning",
    refills: 3,
    color: "bg-accent",
  },
  {
    name: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily — after meals",
    refills: 1,
    color: "bg-primary",
  },
  {
    name: "Atorvastatin",
    dosage: "20mg",
    frequency: "Once daily — night",
    refills: 2,
    color: "bg-foreground",
  },
];

/* ═══════════════════════ COMPONENT ═════════════════════════ */
export default function PatientPortal() {
  const [view, setView] = useState<View>("auth");
  const [tab, setTab] = useState<AuthTab>("login");

  /* login form state */
  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");

  /* register form state */
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regDob, setRegDob] = useState("");
  const [regPw, setRegPw] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView("dashboard");
  };

  /* ───────────────── input style helper ─────────────────── */
  const inputCls =
    "w-full bg-transparent border-2 border-foreground px-4 py-3 font-mono text-sm text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition-colors";

  /* ══════════════════ AUTH VIEW ══════════════════ */
  if (view === "auth") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Hero Header */}
        <motion.div
          className="bg-foreground text-background px-6 md:px-16 py-16 border-b-4 border-primary"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs text-primary tracking-widest mb-3">
            REDCHERRY HOSPITAL MANAGEMENT SYSTEM
          </p>
          <h1 className="font-clash text-6xl md:text-8xl leading-none tracking-tight text-background">
            PATIENT
            <br />
            PORTAL
          </h1>
          <p className="font-mono text-sm text-background/50 mt-4 max-w-lg">
            Secure access to your health records, appointments, prescriptions,
            and telemedicine services.
          </p>
        </motion.div>

        {/* Auth Card */}
        <div className="flex-1 flex items-center justify-center px-4 py-16">
          <motion.div
            className="w-full max-w-lg border-2 border-foreground bg-background"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.4 }}
          >
            {/* Tab switcher */}
            <div className="flex border-b-2 border-foreground">
              {(["login", "register"] as AuthTab[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 py-4 font-clash text-lg tracking-widest transition-colors ${
                    tab === t
                      ? "bg-foreground text-background"
                      : "bg-background text-foreground hover:bg-foreground/10"
                  }`}
                >
                  {t === "login" ? (
                    <span className="flex items-center justify-center gap-2">
                      <LogIn size={16} /> LOGIN
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <UserPlus size={16} /> REGISTER
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="p-8">
              <AnimatePresence mode="wait">
                {tab === "login" ? (
                  /* ─── LOGIN FORM ─── */
                  <motion.form
                    key="login"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-col gap-1">
                      <label className="font-mono text-xs text-foreground/60 tracking-widest">
                        PATIENT ID
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. RC-PAT-2024-0042"
                        value={loginId}
                        onChange={(e) => setLoginId(e.target.value)}
                        className={inputCls}
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-mono text-xs text-foreground/60 tracking-widest">
                        PASSWORD
                      </label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        value={loginPw}
                        onChange={(e) => setLoginPw(e.target.value)}
                        className={inputCls}
                        required
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileTap={{ scale: 0.97 }}
                      className="mt-2 bg-accent text-foreground font-clash text-lg tracking-widest py-4 hover:bg-primary hover:text-background transition-colors border-2 border-foreground"
                    >
                      ACCESS PORTAL →
                    </motion.button>
                    <p className="font-mono text-xs text-foreground/40 text-center">
                      Forgot credentials? Contact{" "}
                      <span className="text-primary">reception@redcherry.health</span>
                    </p>
                  </motion.form>
                ) : (
                  /* ─── REGISTER FORM STEPPER ─── */
                  <motion.div
                    key="register"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                  >
                    <AnimatedStepper onFinalStepCompleted={() => setView("dashboard")} backButtonText="BACK" nextButtonText="NEXT">
                      <Step title="PERSONAL INFO">
                        <div className="flex flex-col gap-1">
                          <label className="font-mono text-xs text-foreground/60 tracking-widest">FULL NAME</label>
                          <input type="text" placeholder="John Doe" value={regName} onChange={(e) => setRegName(e.target.value)} className={inputCls} required />
                        </div>
                        <div className="flex flex-col gap-1 mt-4">
                          <label className="font-mono text-xs text-foreground/60 tracking-widest">DATE OF BIRTH</label>
                          <input type="date" value={regDob} onChange={(e) => setRegDob(e.target.value)} className={inputCls} required />
                        </div>
                      </Step>
                      <Step title="CONTACT DETAILS">
                        <div className="flex flex-col gap-1">
                          <label className="font-mono text-xs text-foreground/60 tracking-widest">EMAIL ADDRESS</label>
                          <input type="email" placeholder="john@email.com" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className={inputCls} required />
                        </div>
                        <div className="flex flex-col gap-1 mt-4">
                          <label className="font-mono text-xs text-foreground/60 tracking-widest">PHONE NUMBER</label>
                          <input type="tel" placeholder="+91 98765 43210" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} className={inputCls} required />
                        </div>
                      </Step>
                      <Step title="SECURITY SETUP">
                        <div className="flex flex-col gap-1">
                          <label className="font-mono text-xs text-foreground/60 tracking-widest">PASSWORD</label>
                          <input type="password" placeholder="Min. 8 characters" value={regPw} onChange={(e) => setRegPw(e.target.value)} className={inputCls} required />
                        </div>
                        <div className="mt-6 p-4 border-2 border-foreground bg-accent">
                          <p className="font-mono text-xs font-bold text-foreground leading-relaxed uppercase">
                            By completing registration, you agree to RedCherry Hospital's terms of service and medical privacy policies.
                          </p>
                        </div>
                      </Step>
                    </AnimatedStepper>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <Footer />
      </div>
    );
  }

  /* ══════════════════ DASHBOARD VIEW ══════════════════ */
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Patient Header Bar ── */}
      <motion.div
        className="bg-foreground text-background border-b-4 border-primary px-6 md:px-12 py-8"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary border-2 border-background flex items-center justify-center shrink-0">
              <User size={28} className="text-background" />
            </div>
            <div>
              <h2 className="font-clash text-3xl md:text-4xl text-background leading-none">
                JOHN DOE
              </h2>
              <p className="font-mono text-xs text-background/50 mt-1 tracking-widest">
                ID: RC-PAT-2024-0042
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-accent text-foreground font-mono text-xs px-4 py-2 tracking-widest border-2 border-foreground">
              ● REGISTERED
            </span>
            <button
              onClick={() => setView("auth")}
              className="font-mono text-xs text-background/50 border-2 border-background/30 px-4 py-2 hover:border-primary hover:text-primary transition-colors"
            >
              LOGOUT
            </button>
          </div>
        </div>
      </motion.div>

      <div className="flex-1 px-6 md:px-12 py-10 flex flex-col gap-10">

        {/* ── Quick Action Cards ── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            QUICK ACTIONS
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: <Calendar size={26} />,
                label: "Book Appointment",
                sub: "Schedule a visit",
                href: "/appointments",
                accent: true,
              },
              {
                icon: <FileText size={26} />,
                label: "View Records",
                sub: "Medical history",
                href: "#records",
                accent: false,
              },
              {
                icon: <Download size={26} />,
                label: "Download Reports",
                sub: "Lab & imaging",
                href: "#reports",
                accent: false,
              },
              {
                icon: <Video size={26} />,
                label: "Telemedicine",
                sub: "Video consult",
                href: "#tele",
                accent: false,
              },
            ].map(({ icon, label, sub, href, accent }) => (
              <Link to={href} key={label}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className={`border-2 border-foreground p-5 flex flex-col gap-3 cursor-pointer transition-colors h-full ${
                    accent
                      ? "bg-accent text-foreground hover:bg-primary hover:text-background"
                      : "bg-background text-foreground hover:bg-foreground hover:text-background"
                  }`}
                >
                  {icon}
                  <div>
                    <p className="font-clash text-sm leading-snug">{label}</p>
                    <p className="font-mono text-xs opacity-60 mt-0.5">{sub}</p>
                  </div>
                  <ChevronRight size={14} className="self-end" />
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* ── Upcoming Appointments ── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            UPCOMING APPOINTMENTS
          </h3>
          <div className="border-2 border-foreground overflow-x-auto">
            <table className="w-full text-sm font-mono">
              <thead className="bg-foreground text-background">
                <tr>
                  {["DATE & TIME", "DOCTOR", "DEPARTMENT", "STATUS"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-5 py-3 text-xs tracking-widest font-mono font-normal"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {APPOINTMENTS.map((row, i) => (
                  <tr
                    key={i}
                    className="border-t-2 border-foreground hover:bg-foreground/5 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <p className="text-foreground">{row.date}</p>
                      <p className="text-foreground/40 text-xs flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {row.time}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-foreground">{row.doctor}</td>
                    <td className="px-5 py-4 text-foreground/70">{row.department}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`text-xs px-3 py-1 tracking-widest border ${
                          row.status === "CONFIRMED"
                            ? "bg-accent text-foreground border-foreground"
                            : "bg-background text-primary border-primary"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* ── Medical History ── */}
        <motion.section
          id="records"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            MEDICAL HISTORY
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MEDICAL_HISTORY.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="border-2 border-foreground bg-background p-6 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-primary">{item.icon}</span>
                  <span
                    className={`font-mono text-xs px-2 py-1 tracking-widest border ${
                      item.tag === "ACTIVE"
                        ? "bg-accent text-foreground border-foreground"
                        : item.tag === "RESOLVED"
                        ? "bg-foreground text-background border-foreground"
                        : "bg-primary text-background border-primary"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <div>
                  <p className="font-clash text-lg text-foreground leading-tight">
                    {item.condition}
                  </p>
                  <p className="font-mono text-xs text-foreground/40 mt-0.5">
                    Since {item.year}
                  </p>
                </div>
                <p className="font-mono text-xs text-foreground/60 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Active Prescriptions ── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            ACTIVE PRESCRIPTIONS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRESCRIPTIONS.map((rx, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="border-2 border-foreground bg-background overflow-hidden"
              >
                {/* colored top bar */}
                <div className={`${rx.color} h-2`} />
                <div className="p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <Pill
                      size={20}
                      className={
                        rx.color === "bg-accent"
                          ? "text-accent"
                          : rx.color === "bg-primary"
                          ? "text-primary"
                          : "text-foreground"
                      }
                    />
                    <div>
                      <p className="font-clash text-lg text-foreground leading-none">
                        {rx.name}
                      </p>
                      <p className="font-mono text-xs text-foreground/50 mt-0.5">
                        {rx.dosage}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-foreground/20 pt-3 flex flex-col gap-1">
                    <p className="font-mono text-xs text-foreground/60">
                      <span className="text-foreground/30 tracking-widest">FREQ </span>
                      {rx.frequency}
                    </p>
                    <p className="font-mono text-xs">
                      <span className="text-foreground/30 tracking-widest">REFILLS </span>
                      <span
                        className={
                          rx.refills > 1 ? "text-accent" : "text-primary"
                        }
                      >
                        {rx.refills} remaining
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Insurance Panel ── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            INSURANCE
          </h3>
          <div className="border-2 border-foreground bg-foreground text-background p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary border-2 border-background/30 flex items-center justify-center shrink-0">
                  <Shield size={22} className="text-background" />
                </div>
                <div>
                  <p className="font-mono text-xs text-background/40 tracking-widest mb-1">
                    INSURANCE PLAN
                  </p>
                  <p className="font-clash text-2xl md:text-3xl text-background leading-none">
                    BLUECROSS PREMIUM
                  </p>
                  <p className="font-mono text-xs text-background/50 mt-1">
                    Policy No: BC-2024-RC-8821
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[
                  { label: "COVERAGE", value: "90%" },
                  { label: "STATUS", value: "ACTIVE" },
                  { label: "NEXT RENEWAL", value: "Dec 2026" },
                ].map(({ label, value }) => (
                  <div key={label} className="border-l-2 border-background/20 pl-4">
                    <p className="font-mono text-xs text-background/40 tracking-widest">
                      {label}
                    </p>
                    <p
                      className={`font-clash text-xl mt-1 ${
                        label === "STATUS" ? "text-accent" : "text-background"
                      }`}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── Telemedicine Section ── */}
        <motion.section
          id="tele"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
        >
          <h3 className="font-clash text-xl tracking-widest text-foreground mb-4 border-b-2 border-foreground pb-2">
            TELEMEDICINE
          </h3>
          <div className="border-2 border-foreground bg-background p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 border-2 border-foreground bg-foreground flex items-center justify-center shrink-0">
                <Video size={26} className="text-accent" />
              </div>
              <div>
                <p className="font-clash text-2xl text-foreground leading-none">
                  VIDEO CONSULTATION
                </p>
                <p className="font-mono text-xs text-foreground/50 mt-1">
                  Connect with your doctor instantly — available 24 × 7
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-accent text-foreground font-clash text-lg tracking-widest px-10 py-4 border-2 border-foreground hover:bg-primary hover:text-background transition-colors whitespace-nowrap"
            >
              START VIDEO CONSULTATION
            </motion.button>
          </div>
        </motion.section>

      </div>

      <Footer />
    </div>
  );
}
