import { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { Search, Bell, Phone, User, Menu, X } from 'lucide-react';
import { motion, useMotionValue, useTransform, useSpring, MotionValue } from 'motion/react';
import StaggeredMenu from './StaggeredMenu';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Emergency', path: '/emergency' },
  { label: 'Appointments', path: '/appointments' },
  { label: 'Pharmacy', path: '/pharmacy' },
  { label: 'Laboratory', path: '/laboratory' },
  { label: 'Dashboard', path: '/admin' },
  { label: 'Billing', path: '/billing' },
];

const springConfig = { mass: 0.1, stiffness: 150, damping: 12 };
const distance = 150;
const baseScale = 1;
const magnifiedScale = 1.4;

function MagnifiedNavItem({ 
  link, 
  mouseX, 
  pathname 
}: { 
  link: { label: string; path: string }; 
  mouseX: MotionValue<number>;
  pathname: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  
  const mouseDistance = useTransform(mouseX, val => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - rect.x - rect.width / 2;
  });

  const targetScale = useTransform(
    mouseDistance, 
    [-distance, 0, distance], 
    [baseScale, magnifiedScale, baseScale]
  );
  
  const scale = useSpring(targetScale, springConfig);

  return (
    <div ref={ref} className="flex items-end">
      <motion.div style={{ scale, transformOrigin: 'bottom center' }}>
        <Link
          to={link.path}
          className="relative group overflow-hidden py-1 whitespace-nowrap block"
        >
          <span className="relative z-10">{link.label}</span>
          <span
            className={`absolute bottom-0 left-0 w-full h-[2px] bg-[#31EF07] transition-transform duration-300 ease-[cubic-bezier(0.165,0.84,0.44,1)] ${
              pathname === link.path
                ? 'translate-x-0'
                : '-translate-x-full group-hover:translate-x-0'
            }`}
          />
        </Link>
      </motion.div>
    </div>
  );
}

const Nav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const mouseX = useMotionValue(Infinity);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 mix-blend-difference text-[#E3E2DE] pointer-events-none">
        <div className="flex items-center justify-between px-6 py-5 pointer-events-auto font-mono text-xs uppercase tracking-widest">
          {/* Branding */}
          <Link
            to="/"
            className="font-clash text-xl md:text-2xl font-bold tracking-tighter whitespace-nowrap"
          >
            REDCHERRY HOSPITAL
          </Link>

          {/* Desktop Nav Links */}
          <motion.nav 
            className="hidden xl:flex gap-6 items-end h-[30px]"
            onMouseMove={(e) => mouseX.set(e.pageX)}
            onMouseLeave={() => mouseX.set(Infinity)}
          >
            {navLinks.map((link) => (
              <MagnifiedNavItem 
                key={link.label} 
                link={link} 
                mouseX={mouseX} 
                pathname={location.pathname} 
              />
            ))}
          </motion.nav>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            <Link to="/search" className="hover:text-[#31EF07] transition-colors" aria-label="Search">
              <Search size={18} />
            </Link>
            <Link to="/notifications" className="relative hover:text-[#31EF07] transition-colors" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#C72A09] rounded-full animate-pulse" />
            </Link>
            <StaggeredMenu
              items={[
                { label: 'Collection', ariaLabel: 'View our facility photo collection', link: '/collection' },
                { label: 'Archive', ariaLabel: 'Hospital legacy & roadmap archive', link: '/archive' },
                { label: 'Identity', ariaLabel: 'Our hospital identity & leadership portfolio', link: '/identity' },
                { label: 'Contact', ariaLabel: 'Get in touch', link: '/appointments' }
              ]}
              socialItems={[
                { label: 'Instagram', link: 'https://instagram.com' },
                { label: 'Twitter', link: 'https://twitter.com' },
                { label: 'LinkedIn', link: 'https://linkedin.com' },
                { label: 'GitHub', link: 'https://github.com' }
              ]}
              colors={['#1B0E0D', '#C72A09', '#060010']}
              accentColor="#31EF07"
            />
            <Link to="/patient" aria-label="Patient Portal">
              <User size={18} className="hover:text-[#31EF07] transition-colors" />
            </Link>
            <button
              className="xl:hidden hover:text-[#31EF07] transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-[#1B0E0D] text-[#E3E2DE] flex flex-col p-8">
          <div className="flex justify-between items-center mb-12">
            <span className="font-clash text-2xl font-bold uppercase tracking-tighter">
              REDCHERRY HOSPITAL
            </span>
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X size={28} />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="font-clash text-5xl font-bold uppercase tracking-tighter hover:text-[#C72A09] transition-colors border-b border-[#E3E2DE]/10 pb-4"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto font-mono text-sm text-[#E3E2DE]/50">
            Emergency: 911-RC-MED
          </div>
        </div>
      )}
    </>
  );
};

export default Nav;
