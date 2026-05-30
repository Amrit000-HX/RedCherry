import { useState } from "react";
import { motion } from "motion/react";
import {
  DollarSign,
  AlertCircle,
  Clock,
  CheckCircle2,
  FileText,
  Send,
  CreditCard,
  Upload,
  ChevronDown,
  Receipt,
  Bell,
  TrendingUp,
  Shield,
  Filter,
  Download,
  Eye,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Footer from "../components/Footer";

/* ─── DATA ─────────────────────────────────────────────────────────── */

const revenueData = [
  { day: "MON", value: 32000 },
  { day: "TUE", value: 41000 },
  { day: "WED", value: 38000 },
  { day: "THU", value: 45000 },
  { day: "FRI", value: 51000 },
  { day: "SAT", value: 48000 },
  { day: "SUN", value: 44000 },
];

const billingRows = [
  {
    billId: "BL-2024-0081",
    patientName: "Aria Thompson",
    patientId: "PT-10045",
    admDate: "12 May 2024",
    disDate: "18 May 2024",
    services: "ICU Stay",
    total: "$14,200",
    insurance: "$10,650",
    payable: "$3,550",
    status: "PAID",
  },
  {
    billId: "BL-2024-0082",
    patientName: "Marcus Rivera",
    patientId: "PT-10046",
    admDate: "15 May 2024",
    disDate: "20 May 2024",
    services: "Surgery",
    total: "$22,800",
    insurance: "$18,240",
    payable: "$4,560",
    status: "INSURANCE PENDING",
  },
  {
    billId: "BL-2024-0083",
    patientName: "Sofia Patel",
    patientId: "PT-10047",
    admDate: "10 May 2024",
    disDate: "11 May 2024",
    services: "OPD Consultation",
    total: "$450",
    insurance: "$0",
    payable: "$450",
    status: "PAID",
  },
  {
    billId: "BL-2024-0084",
    patientName: "James Okafor",
    patientId: "PT-10048",
    admDate: "01 Apr 2024",
    disDate: "08 Apr 2024",
    services: "Radiology",
    total: "$3,100",
    insurance: "$2,170",
    payable: "$930",
    status: "OVERDUE",
  },
  {
    billId: "BL-2024-0085",
    patientName: "Lena Fischer",
    patientId: "PT-10049",
    admDate: "18 May 2024",
    disDate: "19 May 2024",
    services: "Lab Tests",
    total: "$780",
    insurance: "$390",
    payable: "$390",
    status: "PENDING",
  },
  {
    billId: "BL-2024-0086",
    patientName: "Raj Krishnamurthy",
    patientId: "PT-10050",
    admDate: "14 May 2024",
    disDate: "22 May 2024",
    services: "Surgery",
    total: "$31,500",
    insurance: "$25,200",
    payable: "$6,300",
    status: "INSURANCE PENDING",
  },
  {
    billId: "BL-2024-0087",
    patientName: "Natalie Dupont",
    patientId: "PT-10051",
    admDate: "05 Mar 2024",
    disDate: "06 Mar 2024",
    services: "Pharmacy",
    total: "$620",
    insurance: "$310",
    payable: "$310",
    status: "OVERDUE",
  },
  {
    billId: "BL-2024-0088",
    patientName: "Chen Wei",
    patientId: "PT-10052",
    admDate: "23 May 2024",
    disDate: "25 May 2024",
    services: "ICU Stay",
    total: "$9,400",
    insurance: "$7,520",
    payable: "$1,880",
    status: "PENDING",
  },
];

const claimRows = [
  {
    claimId: "CLM-2024-441",
    patient: "Aria Thompson",
    insurer: "BlueCross",
    amount: "$10,650",
    submitted: "18 May 2024",
    status: "APPROVED",
    settlement: "$10,650",
  },
  {
    claimId: "CLM-2024-442",
    patient: "Marcus Rivera",
    insurer: "Aetna",
    amount: "$18,240",
    submitted: "20 May 2024",
    status: "UNDER REVIEW",
    settlement: "—",
  },
  {
    claimId: "CLM-2024-443",
    patient: "James Okafor",
    insurer: "UnitedHealth",
    amount: "$2,170",
    submitted: "08 Apr 2024",
    status: "REJECTED",
    settlement: "$0",
  },
  {
    claimId: "CLM-2024-444",
    patient: "Raj Krishnamurthy",
    insurer: "Cigna",
    amount: "$25,200",
    submitted: "22 May 2024",
    status: "SUBMITTED",
    settlement: "—",
  },
  {
    claimId: "CLM-2024-445",
    patient: "Natalie Dupont",
    insurer: "Medicare",
    amount: "$310",
    submitted: "06 Mar 2024",
    status: "APPROVED",
    settlement: "$310",
  },
  {
    claimId: "CLM-2024-446",
    patient: "Lena Fischer",
    insurer: "Medicaid",
    amount: "$390",
    submitted: "19 May 2024",
    status: "UNDER REVIEW",
    settlement: "—",
  },
];

const paymentHistory = [
  {
    payId: "PAY-2024-901",
    patient: "Aria Thompson",
    method: "Insurance",
    amount: "$10,650",
    date: "18 May 2024",
  },
  {
    payId: "PAY-2024-902",
    patient: "Sofia Patel",
    method: "Card",
    amount: "$450",
    date: "11 May 2024",
  },
  {
    payId: "PAY-2024-903",
    patient: "Natalie Dupont",
    method: "Cash",
    amount: "$310",
    date: "06 Mar 2024",
  },
  {
    payId: "PAY-2024-904",
    patient: "Chen Wei",
    method: "UPI",
    amount: "$920",
    date: "24 May 2024",
  },
  {
    payId: "PAY-2024-905",
    patient: "Lena Fischer",
    method: "Card",
    amount: "$195",
    date: "19 May 2024",
  },
];

const overdueAlerts = [
  {
    patient: "James Okafor",
    patientId: "PT-10048",
    amount: "$930",
    daysOverdue: 47,
    billId: "BL-2024-0084",
  },
  {
    patient: "Natalie Dupont",
    patientId: "PT-10051",
    amount: "$310",
    daysOverdue: 80,
    billId: "BL-2024-0087",
  },
  {
    patient: "Kevin Marsh",
    patientId: "PT-10038",
    amount: "$1,840",
    daysOverdue: 62,
    billId: "BL-2024-0073",
  },
];

/* ─── STATUS BADGE ──────────────────────────────────────────────────── */

const statusConfig: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  PAID: {
    bg: "bg-[#31EF07]/10",
    text: "text-[#31EF07]",
    border: "border-[#31EF07]",
  },
  PENDING: {
    bg: "bg-yellow-400/10",
    text: "text-yellow-400",
    border: "border-yellow-400",
  },
  OVERDUE: {
    bg: "bg-[#C72A09]/10",
    text: "text-[#C72A09]",
    border: "border-[#C72A09]",
  },
  "INSURANCE PENDING": {
    bg: "bg-blue-400/10",
    text: "text-blue-400",
    border: "border-blue-400",
  },
  APPROVED: {
    bg: "bg-[#31EF07]/10",
    text: "text-[#31EF07]",
    border: "border-[#31EF07]",
  },
  REJECTED: {
    bg: "bg-[#C72A09]/10",
    text: "text-[#C72A09]",
    border: "border-[#C72A09]",
  },
  SUBMITTED: {
    bg: "bg-purple-400/10",
    text: "text-purple-400",
    border: "border-purple-400",
  },
  "UNDER REVIEW": {
    bg: "bg-blue-400/10",
    text: "text-blue-400",
    border: "border-blue-400",
  },
};

function StatusBadge({ status }: { status: string }) {
  const cfg = statusConfig[status] ?? {
    bg: "bg-gray-400/10",
    text: "text-gray-400",
    border: "border-gray-400",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-mono font-bold border ${cfg.border} ${cfg.bg} ${cfg.text}`}
    >
      {status}
    </span>
  );
}

/* ─── METHOD BADGE ──────────────────────────────────────────────────── */

const methodColors: Record<string, string> = {
  Cash: "border-[#31EF07] text-[#31EF07]",
  Card: "border-blue-400 text-blue-400",
  Insurance: "border-yellow-400 text-yellow-400",
  UPI: "border-purple-400 text-purple-400",
};

function MethodBadge({ method }: { method: string }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-mono font-bold border ${
        methodColors[method] ?? "border-foreground text-foreground"
      }`}
    >
      {method}
    </span>
  );
}

/* ─── CUSTOM TOOLTIP ────────────────────────────────────────────────── */

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
}) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-foreground text-background border-2 border-[#C72A09] px-3 py-2 font-mono text-xs">
        <p className="font-bold">{label}</p>
        <p className="text-[#C72A09]">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

/* ─── MAIN COMPONENT ────────────────────────────────────────────────── */

export default function Billing() {
  const [claimForm, setClaimForm] = useState({
    patientId: "",
    provider: "",
    policy: "",
    claimType: "",
    diagCode: "",
    amount: "",
  });
  const [fileUploaded, setFileUploaded] = useState(false);
  const [filterStatus, setFilterStatus] = useState("ALL");

  const filteredBills =
    filterStatus === "ALL"
      ? billingRows
      : billingRows.filter((r) => r.status === filterStatus);

  return (
    <div className="min-h-screen bg-background font-general">
      {/* ── PAGE HEADER ─────────────────────────────────────────────── */}
      <motion.div
        className="bg-foreground border-b-4 border-[#C72A09]"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-mono text-[10px] text-[#C72A09] border border-[#C72A09] px-2 py-0.5">
                  DEPT-FIN-011
                </span>
                <span className="font-mono text-[10px] text-background/50">
                  FINANCE DIVISION
                </span>
              </div>
              <h1 className="font-clash text-3xl md:text-5xl lg:text-6xl text-background tracking-tight leading-none">
                BILLING &amp;
              </h1>
              <h1 className="font-clash text-3xl md:text-5xl lg:text-6xl text-[#C72A09] tracking-tight leading-none">
                FINANCIAL SERVICES
              </h1>
              <div className="flex items-center gap-2 mt-3">
                <span className="font-mono text-xs text-background/60">
                  FINANCE HEAD:
                </span>
                <span className="font-mono text-xs text-background font-bold">
                  ROBERT CHEN — CFO
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-2 items-start md:items-end">
              <div className="font-mono text-[10px] text-background/40">
                {new Date().toUTCString().toUpperCase()}
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-1.5 border-2 border-[#31EF07] text-[#31EF07] font-mono text-xs px-3 py-1.5 hover:bg-[#31EF07] hover:text-foreground transition-colors">
                  <Download size={12} />
                  EXPORT REPORT
                </button>
                <button className="flex items-center gap-1.5 border-2 border-[#C72A09] text-[#C72A09] font-mono text-xs px-3 py-1.5 hover:bg-[#C72A09] hover:text-background transition-colors">
                  <Filter size={12} />
                  FILTERS
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="px-6 py-8 space-y-10">
        {/* ── KPI ROW ─────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {[
            {
              icon: <DollarSign size={20} />,
              label: "REVENUE TODAY",
              value: "$48,250",
              sub: "+12.4% vs yesterday",
              color: "text-[#31EF07]",
              border: "border-[#31EF07]",
            },
            {
              icon: <AlertCircle size={20} />,
              label: "OUTSTANDING",
              value: "$127,340",
              sub: "Across 31 patients",
              color: "text-[#C72A09]",
              border: "border-[#C72A09]",
            },
            {
              icon: <Clock size={20} />,
              label: "CLAIMS PENDING",
              value: "43",
              sub: "Awaiting insurer response",
              color: "text-yellow-400",
              border: "border-yellow-400",
            },
            {
              icon: <CheckCircle2 size={20} />,
              label: "SETTLED TODAY",
              value: "28",
              sub: "Bills fully closed",
              color: "text-blue-400",
              border: "border-blue-400",
            },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              className={`bg-background border-2 border-foreground p-5 relative overflow-hidden`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.07 }}
              whileHover={{ y: -3 }}
            >
              <div
                className={`absolute top-0 left-0 w-1 h-full ${kpi.border.replace(
                  "border",
                  "bg"
                )}`}
              />
              <div className={`${kpi.color} mb-3`}>{kpi.icon}</div>
              <div className="font-mono text-[10px] text-foreground/50 mb-1">
                {kpi.label}
              </div>
              <div className={`font-clash text-3xl ${kpi.color}`}>
                {kpi.value}
              </div>
              <div className="font-mono text-[10px] text-foreground/40 mt-1">
                {kpi.sub}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── REVENUE CHART ─────────────────────────────────────── */}
        <motion.div
          className="border-2 border-foreground bg-background"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="flex items-center justify-between px-5 py-3 border-b-2 border-foreground">
            <div className="flex items-center gap-3">
              <TrendingUp size={16} className="text-[#C72A09]" />
              <span className="font-clash text-lg">WEEKLY REVENUE TREND</span>
              <span className="font-mono text-[10px] text-foreground/40 border border-foreground/30 px-2 py-0.5">
                LAST 7 DAYS
              </span>
            </div>
            <span className="font-mono text-xs text-[#31EF07]">
              ▲ TOTAL: $299,000
            </span>
          </div>
          <div className="p-5">
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart
                data={revenueData}
                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
              >
                <defs>
                  <linearGradient
                    id="revenueGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#C72A09" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#C72A09" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1B0E0D"
                  strokeOpacity={0.08}
                />
                <XAxis
                  dataKey="day"
                  tick={{
                    fontFamily: "monospace",
                    fontSize: 11,
                    fill: "#1B0E0D",
                  }}
                  axisLine={{ stroke: "#1B0E0D", strokeWidth: 2 }}
                  tickLine={false}
                />
                <YAxis
                  tick={{
                    fontFamily: "monospace",
                    fontSize: 10,
                    fill: "#1B0E0D",
                  }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#C72A09"
                  strokeWidth={2.5}
                  fill="url(#revenueGrad)"
                  dot={{ fill: "#C72A09", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#C72A09", stroke: "#1B0E0D", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── PATIENT BILLING TABLE ───────────────────────────────── */}
        <motion.div
          className="border-2 border-foreground bg-background"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-3 border-b-2 border-foreground gap-3">
            <div className="flex items-center gap-3">
              <FileText size={16} className="text-[#C72A09]" />
              <span className="font-clash text-lg">PATIENT BILLING REGISTER</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {["ALL", "PAID", "PENDING", "OVERDUE", "INSURANCE PENDING"].map(
                (s) => (
                  <button
                    key={s}
                    onClick={() => setFilterStatus(s)}
                    className={`font-mono text-[10px] px-2 py-1 border transition-colors ${
                      filterStatus === s
                        ? "bg-foreground text-background border-foreground"
                        : "border-foreground/30 text-foreground/50 hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-foreground bg-foreground/5">
                  {[
                    "BILL ID",
                    "PATIENT NAME",
                    "PATIENT ID",
                    "ADM DATE",
                    "DIS DATE",
                    "SERVICES",
                    "TOTAL",
                    "INSURANCE",
                    "PAYABLE",
                    "STATUS",
                    "ACTIONS",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-2.5 text-left font-mono text-[10px] text-foreground/50 whitespace-nowrap border-r border-foreground/10 last:border-r-0"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredBills.map((row, i) => (
                  <motion.tr
                    key={row.billId}
                    className={`border-b border-foreground/10 hover:bg-foreground/5 transition-colors ${
                      row.status === "OVERDUE"
                        ? "bg-[#C72A09]/5"
                        : ""
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <td className="px-3 py-2.5 font-mono text-[11px] text-[#C72A09] whitespace-nowrap">
                      {row.billId}
                    </td>
                    <td className="px-3 py-2.5 font-general text-sm font-semibold whitespace-nowrap">
                      {row.patientName}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-foreground/60 whitespace-nowrap">
                      {row.patientId}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] whitespace-nowrap">
                      {row.admDate}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] whitespace-nowrap">
                      {row.disDate}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="font-mono text-[10px] border border-foreground/30 px-2 py-0.5 whitespace-nowrap">
                        {row.services}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-clash text-base whitespace-nowrap">
                      {row.total}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-[11px] text-[#31EF07] whitespace-nowrap">
                      {row.insurance}
                    </td>
                    <td className="px-3 py-2.5 font-clash text-base text-[#C72A09] whitespace-nowrap">
                      {row.payable}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1.5 flex-wrap">
                        <button className="flex items-center gap-1 font-mono text-[9px] px-2 py-1 border border-foreground/30 hover:border-foreground transition-colors whitespace-nowrap">
                          <Eye size={9} /> VIEW
                        </button>
                        <button className="flex items-center gap-1 font-mono text-[9px] px-2 py-1 border border-blue-400/50 text-blue-400 hover:bg-blue-400/10 transition-colors whitespace-nowrap">
                          <Send size={9} /> INVOICE
                        </button>
                        {row.status !== "PAID" && (
                          <button className="flex items-center gap-1 font-mono text-[9px] px-2 py-1 border border-[#31EF07]/60 text-[#31EF07] hover:bg-[#31EF07]/10 transition-colors whitespace-nowrap">
                            <CheckCircle2 size={9} /> PAID
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-3 border-t border-foreground/10 flex justify-between items-center">
            <span className="font-mono text-[10px] text-foreground/40">
              SHOWING {filteredBills.length} OF {billingRows.length} RECORDS
            </span>
            <div className="flex gap-2">
              <button className="font-mono text-[10px] border border-foreground/30 px-3 py-1 hover:bg-foreground/5 transition-colors">
                ← PREV
              </button>
              <button className="font-mono text-[10px] border border-foreground/30 px-3 py-1 hover:bg-foreground/5 transition-colors">
                NEXT →
              </button>
            </div>
          </div>
        </motion.div>

        {/* ── INSURANCE CLAIM FORM + TRACKER ─────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* FORM */}
          <motion.div
            className="border-2 border-foreground bg-background"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 px-5 py-3 border-b-2 border-foreground bg-foreground/5">
              <Shield size={16} className="text-[#C72A09]" />
              <span className="font-clash text-lg">
                INSURANCE CLAIM SUBMISSION
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Patient ID */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  PATIENT ID
                </label>
                <input
                  type="text"
                  placeholder="PT-XXXXX"
                  value={claimForm.patientId}
                  onChange={(e) =>
                    setClaimForm({ ...claimForm, patientId: e.target.value })
                  }
                  className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm placeholder:text-foreground/30 focus:outline-none focus:border-[#C72A09] transition-colors"
                />
              </div>

              {/* Insurance Provider */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  INSURANCE PROVIDER
                </label>
                <div className="relative">
                  <select
                    value={claimForm.provider}
                    onChange={(e) =>
                      setClaimForm({ ...claimForm, provider: e.target.value })
                    }
                    className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm focus:outline-none focus:border-[#C72A09] transition-colors appearance-none"
                  >
                    <option value="">SELECT PROVIDER</option>
                    <option>BlueCross</option>
                    <option>Aetna</option>
                    <option>Cigna</option>
                    <option>UnitedHealth</option>
                    <option>Medicare</option>
                    <option>Medicaid</option>
                    <option>Other</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none"
                  />
                </div>
              </div>

              {/* Policy Number */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  POLICY NUMBER
                </label>
                <input
                  type="text"
                  placeholder="e.g. BCB-12345678"
                  value={claimForm.policy}
                  onChange={(e) =>
                    setClaimForm({ ...claimForm, policy: e.target.value })
                  }
                  className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm placeholder:text-foreground/30 focus:outline-none focus:border-[#C72A09] transition-colors"
                />
              </div>

              {/* Claim Type */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  CLAIM TYPE
                </label>
                <div className="relative">
                  <select
                    value={claimForm.claimType}
                    onChange={(e) =>
                      setClaimForm({ ...claimForm, claimType: e.target.value })
                    }
                    className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm focus:outline-none focus:border-[#C72A09] transition-colors appearance-none"
                  >
                    <option value="">SELECT TYPE</option>
                    <option>Hospitalization</option>
                    <option>OPD</option>
                    <option>Emergency</option>
                    <option>Surgical</option>
                    <option>Diagnostic</option>
                  </select>
                  <ChevronDown
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none"
                  />
                </div>
              </div>

              {/* Diagnosis Code */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  DIAGNOSIS CODE (ICD-10)
                </label>
                <input
                  type="text"
                  placeholder="e.g. J18.9"
                  value={claimForm.diagCode}
                  onChange={(e) =>
                    setClaimForm({ ...claimForm, diagCode: e.target.value })
                  }
                  className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm placeholder:text-foreground/30 focus:outline-none focus:border-[#C72A09] transition-colors"
                />
              </div>

              {/* Claim Amount */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  CLAIM AMOUNT (USD)
                </label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={claimForm.amount}
                  onChange={(e) =>
                    setClaimForm({ ...claimForm, amount: e.target.value })
                  }
                  className="w-full border-2 border-foreground bg-background px-3 py-2 font-mono text-sm placeholder:text-foreground/30 focus:outline-none focus:border-[#C72A09] transition-colors"
                />
              </div>

              {/* Document Upload */}
              <div>
                <label className="block font-mono text-[10px] text-foreground/50 mb-1.5">
                  SUPPORTING DOCUMENTS
                </label>
                <div
                  className={`border-2 border-dashed ${
                    fileUploaded
                      ? "border-[#31EF07] bg-[#31EF07]/5"
                      : "border-foreground/30 hover:border-foreground"
                  } transition-colors p-6 text-center cursor-pointer`}
                  onClick={() => setFileUploaded(!fileUploaded)}
                >
                  <Upload
                    size={20}
                    className={`mx-auto mb-2 ${
                      fileUploaded ? "text-[#31EF07]" : "text-foreground/40"
                    }`}
                  />
                  {fileUploaded ? (
                    <p className="font-mono text-xs text-[#31EF07]">
                      ✓ 2 FILES ATTACHED
                    </p>
                  ) : (
                    <>
                      <p className="font-mono text-xs text-foreground/50">
                        CLICK OR DRAG FILES HERE
                      </p>
                      <p className="font-mono text-[10px] text-foreground/30 mt-1">
                        PDF, JPG, PNG — MAX 10MB EACH
                      </p>
                    </>
                  )}
                </div>
              </div>

              {/* Submit */}
              <motion.button
                className="w-full bg-[#31EF07] text-foreground font-clash text-lg py-3 border-2 border-[#31EF07] hover:bg-foreground hover:text-[#31EF07] transition-colors"
                whileTap={{ scale: 0.98 }}
              >
                SUBMIT CLAIM →
              </motion.button>
            </div>
          </motion.div>

          {/* CLAIMS TRACKER */}
          <motion.div
            className="border-2 border-foreground bg-background"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 px-5 py-3 border-b-2 border-foreground bg-foreground/5">
              <CreditCard size={16} className="text-[#C72A09]" />
              <span className="font-clash text-lg">INSURANCE CLAIMS TRACKER</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-foreground">
                    {[
                      "CLAIM ID",
                      "PATIENT",
                      "INSURER",
                      "AMOUNT",
                      "SUBMITTED",
                      "STATUS",
                      "SETTLEMENT",
                    ].map((h) => (
                      <th
                        key={h}
                        className="px-3 py-2.5 text-left font-mono text-[10px] text-foreground/50 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {claimRows.map((row, i) => (
                    <motion.tr
                      key={row.claimId}
                      className={`border-b border-foreground/10 hover:bg-foreground/5 transition-colors ${
                        row.status === "REJECTED"
                          ? "border-l-2 border-l-[#C72A09]"
                          : row.status === "APPROVED"
                          ? "border-l-2 border-l-[#31EF07]"
                          : ""
                      }`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#C72A09] whitespace-nowrap">
                        {row.claimId}
                      </td>
                      <td className="px-3 py-2.5 font-general text-xs font-semibold whitespace-nowrap">
                        {row.patient}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] whitespace-nowrap">
                        {row.insurer}
                      </td>
                      <td className="px-3 py-2.5 font-clash text-base whitespace-nowrap">
                        {row.amount}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-foreground/60 whitespace-nowrap">
                        {row.submitted}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <StatusBadge status={row.status} />
                      </td>
                      <td
                        className={`px-3 py-2.5 font-clash text-base whitespace-nowrap ${
                          row.settlement !== "—" && row.settlement !== "$0"
                            ? "text-[#31EF07]"
                            : "text-foreground/40"
                        }`}
                      >
                        {row.settlement}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3 border-t border-foreground/10">
              <div className="flex gap-4 text-[10px] font-mono">
                <span className="text-[#31EF07]">
                  ● APPROVED:{" "}
                  {claimRows.filter((r) => r.status === "APPROVED").length}
                </span>
                <span className="text-yellow-400">
                  ● REVIEW:{" "}
                  {
                    claimRows.filter((r) => r.status === "UNDER REVIEW").length
                  }
                </span>
                <span className="text-[#C72A09]">
                  ● REJECTED:{" "}
                  {claimRows.filter((r) => r.status === "REJECTED").length}
                </span>
                <span className="text-purple-400">
                  ● SUBMITTED:{" "}
                  {claimRows.filter((r) => r.status === "SUBMITTED").length}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── PAYMENT HISTORY ─────────────────────────────────────── */}
        <motion.div
          className="border-2 border-foreground bg-background"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <div className="flex items-center gap-3 px-5 py-3 border-b-2 border-foreground bg-foreground/5">
            <Receipt size={16} className="text-[#C72A09]" />
            <span className="font-clash text-lg">PAYMENT HISTORY</span>
            <span className="font-mono text-[10px] text-foreground/40 border border-foreground/20 px-2 py-0.5 ml-auto">
              RECENT TRANSACTIONS
            </span>
          </div>

          <div className="divide-y divide-foreground/10">
            {paymentHistory.map((pay, i) => (
              <motion.div
                key={pay.payId}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-4 gap-3 hover:bg-foreground/5 transition-colors"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 bg-foreground/10 border border-foreground/20 flex items-center justify-center">
                    <DollarSign size={14} className="text-foreground/60" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#C72A09]">
                        {pay.payId}
                      </span>
                      <MethodBadge method={pay.method} />
                    </div>
                    <div className="font-general text-sm font-semibold mt-0.5">
                      {pay.patient}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="font-clash text-xl">{pay.amount}</div>
                    <div className="font-mono text-[10px] text-foreground/40">
                      {pay.date}
                    </div>
                  </div>
                  <motion.button
                    className="flex items-center gap-1.5 font-mono text-[10px] px-3 py-2 border-2 border-foreground hover:bg-foreground hover:text-background transition-colors"
                    whileTap={{ scale: 0.97 }}
                  >
                    <Receipt size={11} />
                    RECEIPT
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── OUTSTANDING BILLS ALERT PANEL ─────────────────────── */}
        <motion.div
          className="border-2 border-[#C72A09] bg-[#C72A09]/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <div className="flex items-center gap-3 px-5 py-3 border-b-2 border-[#C72A09] bg-[#C72A09]/10">
            <AlertCircle size={16} className="text-[#C72A09]" />
            <span className="font-clash text-lg text-[#C72A09]">
              OVERDUE BILLS — ACTION REQUIRED
            </span>
            <span className="font-mono text-[10px] bg-[#C72A09] text-background px-2 py-0.5 ml-auto">
              {overdueAlerts.length} CRITICAL
            </span>
          </div>

          <div className="p-5 space-y-3">
            <p className="font-mono text-[11px] text-[#C72A09]/70 mb-4">
              ⚠ THE FOLLOWING PATIENTS HAVE OUTSTANDING BALANCES EXCEEDING 30
              DAYS. IMMEDIATE FOLLOW-UP REQUIRED.
            </p>

            {overdueAlerts.map((alert, i) => (
              <motion.div
                key={alert.billId}
                className="border-2 border-[#C72A09]/40 bg-background flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i }}
                whileHover={{ borderColor: "#C72A09" }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#C72A09]/10 border-2 border-[#C72A09]/30 flex items-center justify-center shrink-0">
                    <AlertCircle size={16} className="text-[#C72A09]" />
                  </div>
                  <div>
                    <div className="font-general font-bold text-sm">
                      {alert.patient}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="font-mono text-[10px] text-foreground/50">
                        {alert.patientId}
                      </span>
                      <span className="font-mono text-[10px] text-[#C72A09]/70">
                        BILL: {alert.billId}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="font-clash text-xl text-[#C72A09]">
                        {alert.amount}
                      </span>
                      <span className="font-mono text-[10px] bg-[#C72A09] text-background px-2 py-0.5">
                        {alert.daysOverdue} DAYS OVERDUE
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <motion.button
                    className="flex items-center gap-1.5 font-mono text-[10px] px-4 py-2 border-2 border-[#C72A09] text-[#C72A09] hover:bg-[#C72A09] hover:text-background transition-colors"
                    whileTap={{ scale: 0.97 }}
                  >
                    <Bell size={11} />
                    SEND REMINDER
                  </motion.button>
                  <motion.button
                    className="flex items-center gap-1.5 font-mono text-[10px] px-4 py-2 border-2 border-foreground hover:bg-foreground hover:text-background transition-colors"
                    whileTap={{ scale: 0.97 }}
                  >
                    <Eye size={11} />
                    VIEW BILL
                  </motion.button>
                </div>
              </motion.div>
            ))}

            <div className="pt-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#C72A09]/60">
                TOTAL OVERDUE RECEIVABLE:{" "}
                <strong className="text-[#C72A09]">$3,080</strong>
              </span>
              <button className="font-mono text-[10px] text-[#C72A09] border border-[#C72A09]/40 px-3 py-1 hover:bg-[#C72A09]/10 transition-colors">
                SEND ALL REMINDERS →
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
