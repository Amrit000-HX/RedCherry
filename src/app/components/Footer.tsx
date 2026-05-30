import { Link } from 'react-router';

const Footer = () => (
  <footer className="bg-foreground text-background py-24 px-6 md:px-12 flex flex-col min-h-[70vh] overflow-hidden relative">
    <div className="max-w-[1800px] mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24 z-10">
      {/* Emergency Contacts */}
      <div className="flex flex-col gap-6">
        <div className="font-clash text-xl font-bold uppercase border-b border-background/20 pb-3">
          Emergency Contacts
        </div>
        <ul className="font-mono text-sm flex flex-col gap-4 text-background/70">
          <li><a href="tel:911" className="hover:text-[#31EF07] cursor-pointer transition-colors">Ambulance: 911-RC-AMB</a></li>
          <li><a href="tel:911" className="hover:text-[#31EF07] cursor-pointer transition-colors">Hotline: 911-RC-MED</a></li>
          <li><a href="tel:8002221222" className="hover:text-[#31EF07] cursor-pointer transition-colors">Poison Control: 800-222-1222</a></li>
          <li><a href="tel:911" className="hover:text-[#31EF07] cursor-pointer transition-colors">Trauma Unit: 911-RC-TRU</a></li>
          <li className="text-[#C72A09] font-bold">24/7 OPERATIONAL</li>
        </ul>
      </div>

      {/* Departments */}
      <div className="flex flex-col gap-6">
        <div className="font-clash text-xl font-bold uppercase border-b border-background/20 pb-3">
          Departments
        </div>
        <ul className="font-mono text-sm flex flex-col gap-4 text-background/70">
          {['Cardiology', 'Radiology', 'Surgery', 'ICU', 'Neurology', 'Pediatrics', 'Oncology', 'Orthopedics'].map(d => (
            <li key={d} className="hover:text-[#31EF07] cursor-pointer transition-colors">{d}</li>
          ))}
        </ul>
      </div>

      {/* Patient Resources */}
      <div className="flex flex-col gap-6">
        <div className="font-clash text-xl font-bold uppercase border-b border-background/20 pb-3">
          Patient Resources
        </div>
        <ul className="font-mono text-sm flex flex-col gap-4 text-background/70">
          <li><Link to="/patient" className="hover:text-[#31EF07] transition-colors">Patient Portal</Link></li>
          <li><Link to="/billing" className="hover:text-[#31EF07] transition-colors">Billing & Insurance</Link></li>
          <li><Link to="/appointments" className="hover:text-[#31EF07] transition-colors">Book Appointment</Link></li>
          <li><Link to="/patient" className="hover:text-[#31EF07] transition-colors">Telemedicine</Link></li>
          <li><Link to="/laboratory" className="hover:text-[#31EF07] transition-colors">Lab Reports</Link></li>
          <li><Link to="/pharmacy" className="hover:text-[#31EF07] transition-colors">Pharmacy</Link></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div className="flex flex-col gap-6 border-2 border-background/20 p-6 bg-[#110908]">
        <div className="font-clash text-xl font-bold uppercase">System Alerts</div>
        <p className="font-mono text-xs text-background/50">
          Subscribe to operational updates and emergency broadcast notifications.
        </p>
        <div className="font-mono text-xs text-[#31EF07] flex items-center gap-2">
          <div className="size-2 bg-[#31EF07] rounded-full animate-pulse" />
          LIVE BROADCAST ACTIVE
        </div>
        <div className="flex w-full mt-auto">
          <input
            type="email"
            placeholder="ID / EMAIL ADDRESS"
            className="bg-transparent border-b-2 border-background/20 py-2 w-full font-mono text-sm focus:outline-none focus:border-[#31EF07] text-background placeholder:text-background/30"
          />
          <button className="bg-[#31EF07] text-foreground px-4 font-bold uppercase text-xs hover:bg-white transition-colors whitespace-nowrap">
            Send
          </button>
        </div>
      </div>
    </div>

    {/* Bottom meta */}
    <div className="max-w-[1800px] mx-auto w-full flex flex-col md:flex-row justify-between items-start md:items-center border-t border-background/10 pt-8 gap-4 font-mono text-xs text-background/30 z-10">
      <span>© 2026 RedCherry Hospital. All rights reserved.</span>
      <span>v4.0.0 / REDCHERRY_OS / SEASON 04</span>
    </div>

    {/* Ghost brand typography */}
    <div className="mt-auto w-full flex justify-center z-10 pointer-events-none overflow-hidden">
      <h1 className="font-clash font-bold text-[8vw] leading-[0.8] text-[#D9D9D9]/10 uppercase tracking-tighter whitespace-nowrap">
        REDCHERRY HOSPITAL
      </h1>
    </div>
  </footer>
);

export default Footer;
