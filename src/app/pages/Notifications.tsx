import React, { useRef, useState, useEffect, useCallback, ReactNode, MouseEventHandler } from 'react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import { Link } from 'react-router';
import { Bell, AlertTriangle, Activity, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

// Define the notification data structure
export type NotificationData = {
  id: string;
  title: string;
  summary: string;
  details: string;
  link: string;
  linkText: string;
  date: string;
  type: 'billing' | 'emergency' | 'appointment' | 'laboratory' | 'system';
};

const notifications: NotificationData[] = [
  {
    id: 'n1',
    title: 'CRITICAL: Multiple Trauma Cases Incoming',
    summary: 'ETA 5 mins. Prepare Trauma Bay 1 & 2.',
    details: 'Ambulance RC-AMB-004 and RC-AMB-002 are en route with victims from a multi-vehicle collision. Blood bank alerted. All available ER trauma staff required immediately.',
    link: '/emergency',
    linkText: 'GO TO EMERGENCY DISPATCH',
    date: '10 mins ago',
    type: 'emergency'
  },
  {
    id: 'n2',
    title: 'Pending Invoice #INV-2026-891',
    summary: 'Payment overdue for Patient John Doe.',
    details: 'Invoice for MRI Brain Scan and 2 days ICU observation remains unpaid. Total amount: $4,250. Please review the billing dashboard and send an automated reminder to the patient portal.',
    link: '/billing',
    linkText: 'VIEW BILLING DASHBOARD',
    date: '2 hours ago',
    type: 'billing'
  },
  {
    id: 'n3',
    title: 'Critical Lab Results: RC-PAT-0042',
    summary: 'Blood culture indicates severe sepsis.',
    details: 'Pathology has expedited the blood culture results. Immediate antibiotic intervention required. Attending physician Dr. Sharma has been paged. Review complete panel in the laboratory system.',
    link: '/laboratory',
    linkText: 'OPEN LAB REPORTS',
    date: '3 hours ago',
    type: 'laboratory'
  },
  {
    id: 'n4',
    title: 'Appointment Cancellation Alert',
    summary: 'Dr. Liu surgery schedule modified.',
    details: 'Patient RC-PAT-1055 cancelled their appendectomy follow-up. Slot 14:00-15:00 is now open. Recommend pulling forward waitlisted patients from the general surgery queue.',
    link: '/appointments',
    linkText: 'MANAGE SCHEDULE',
    date: '5 hours ago',
    type: 'appointment'
  },
  {
    id: 'n5',
    title: 'System Maintenance Window',
    summary: 'EMR system will be offline for 15 mins.',
    details: 'Scheduled database optimization will occur at 03:00 AM local time. Ensure all critical patient records are cached or printed for the ICU department during this window.',
    link: '/admin',
    linkText: 'VIEW ADMIN LOGS',
    date: '1 day ago',
    type: 'system'
  },
  {
    id: 'n6',
    title: 'Insurance Claim Denied',
    summary: 'Claim #CLM-9921 rejected by BlueCross.',
    details: 'The claim for outpatient physical therapy was denied due to missing pre-authorization forms. Action required by the billing department to resubmit with proper documentation within 30 days.',
    link: '/billing',
    linkText: 'RESOLVE CLAIM',
    date: '1 day ago',
    type: 'billing'
  },
  {
    id: 'n7',
    title: 'Pharmacy Stock Alert',
    summary: 'Morphine 10mg/mL inventory critical.',
    details: 'Current stock is at 12 units. This is below the minimum threshold of 20 units. Automated reorder has been initiated but requires pharmacist verification.',
    link: '/pharmacy',
    linkText: 'CHECK INVENTORY',
    date: '2 days ago',
    type: 'system'
  }
];

const getIconForType = (type: string, isSelected: boolean) => {
  const iconColor = isSelected ? "text-background" : "text-background";
  switch (type) {
    case 'emergency': return <AlertTriangle size={20} className={iconColor} />;
    case 'billing': return <DollarSign size={20} className={iconColor} />;
    case 'laboratory': return <Activity size={20} className={iconColor} />;
    case 'appointment': return <Calendar size={20} className={iconColor} />;
    default: return <Bell size={20} className={iconColor} />;
  }
};

interface AnimatedItemProps {
  children: ReactNode;
  delay?: number;
  index: number;
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onClick?: MouseEventHandler<HTMLDivElement>;
}

const AnimatedItem: React.FC<AnimatedItemProps> = ({ children, delay = 0, index, onMouseEnter, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: false });
  
  return (
    <motion.div
      ref={ref}
      data-index={index}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0.5 }}
      transition={{ duration: 0.3, delay }}
      className="mb-6 w-full"
    >
      {children}
    </motion.div>
  );
};

export default function Notifications() {
  const listRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  const [keyboardNav, setKeyboardNav] = useState<boolean>(false);

  const handleItemMouseEnter = useCallback((index: number) => {
    setSelectedIndex(index);
    setKeyboardNav(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || (e.key === 'Tab' && !e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex(prev => Math.min(prev + 1, notifications.length - 1));
      } else if (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex(prev => Math.max(prev - 1, 0));
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!keyboardNav || selectedIndex < 0 || !listRef.current) return;
    const container = listRef.current;
    const selectedItem = container.querySelector(`[data-index="${selectedIndex}"]`) as HTMLElement | null;
    
    if (selectedItem) {
      const extraMargin = 50;
      const containerScrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const itemTop = selectedItem.offsetTop;
      const itemBottom = itemTop + selectedItem.offsetHeight;

      if (itemTop < containerScrollTop + extraMargin) {
        container.scrollTo({ top: itemTop - extraMargin, behavior: 'smooth' });
      } else if (itemBottom > containerScrollTop + containerHeight - extraMargin) {
        container.scrollTo({
          top: itemBottom - containerHeight + extraMargin,
          behavior: 'smooth'
        });
      }
    }
    setKeyboardNav(false);
  }, [selectedIndex, keyboardNav]);

  return (
    <div className="min-h-screen bg-background text-foreground font-general flex flex-col">
      <div className="flex-1 max-w-4xl w-full mx-auto px-6 pt-32 pb-20">
        <header className="mb-12 border-b-4 border-foreground pb-6 flex items-end justify-between">
          <div>
            <h1 className="font-clash text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none">
              System<br />Notifications
            </h1>
            <p className="font-mono text-sm mt-4 tracking-widest uppercase">
              Global communication center. Use ↑↓ arrows to navigate.
            </p>
          </div>
          <div className="font-mono text-2xl font-bold text-primary tracking-widest">
            {notifications.length} ALERTS
          </div>
        </header>

        <div className="relative">
          <div
            ref={listRef}
            className="max-h-[600px] overflow-y-auto pr-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {notifications.map((notif, index) => {
              const isSelected = selectedIndex === index;
              return (
                <AnimatedItem
                  key={notif.id}
                  index={index}
                  delay={index * 0.05}
                  onMouseEnter={() => handleItemMouseEnter(index)}
                >
                  <div 
                    className={`border-2 border-foreground transition-all duration-300 ${
                      isSelected ? 'bg-foreground text-background scale-[1.02] shadow-[8px_8px_0px_0px_rgba(199,42,9,1)]' : 'bg-background hover:bg-foreground/5'
                    }`}
                  >
                    <div className="p-6 cursor-pointer outline-none" tabIndex={0} onFocus={() => handleItemMouseEnter(index)}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 border-2 ${isSelected ? 'border-background bg-background' : 'border-foreground bg-foreground'}`}>
                            {getIconForType(notif.type, isSelected)}
                          </div>
                          <div>
                            <h3 className={`font-clash text-xl md:text-2xl font-bold tracking-wide uppercase ${isSelected ? 'text-background' : 'text-foreground'}`}>
                              {notif.title}
                            </h3>
                            <p className={`font-mono text-xs tracking-widest uppercase mt-1 ${isSelected ? 'text-background/70' : 'text-foreground/60'}`}>
                              {notif.date} — {notif.type}
                            </p>
                          </div>
                        </div>
                        {notif.type === 'emergency' && (
                          <div className={`size-3 rounded-full animate-pulse ${isSelected ? 'bg-primary border-2 border-background' : 'bg-primary'}`} />
                        )}
                      </div>
                      
                      <div className={`mt-4 font-mono text-sm uppercase tracking-wider ${isSelected ? 'text-[#31EF07]' : 'text-foreground/80'}`}>
                        {notif.summary}
                      </div>

                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-6 mt-6 border-t-2 border-background/20 font-general text-lg leading-relaxed text-background/90">
                              {notif.details}
                            </div>
                            <div className="mt-6 flex justify-end">
                              <Link 
                                to={notif.link}
                                className="inline-flex items-center gap-2 bg-primary text-background px-6 py-4 font-clash tracking-widest text-sm uppercase font-bold hover:bg-[#31EF07] hover:text-foreground transition-colors group"
                              >
                                {notif.linkText}
                                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </AnimatedItem>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
