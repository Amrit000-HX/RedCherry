import React, { useEffect, useRef, useState, CSSProperties } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router';
import { Search as SearchIcon, ArrowRight } from 'lucide-react';
import Footer from '../components/Footer';

type KeywordItem = {
  label: string;
  href: string;
  rotation: number;
  hoverStyles: {
    bgColor: string;
    textColor: string;
    shadow: string;
  };
};

const SUGGESTED_KEYWORDS: KeywordItem[] = [
  { 
    label: 'emergency', 
    href: '/emergency', 
    rotation: -4, 
    hoverStyles: { bgColor: '#C72A09', textColor: '#E3E2DE', shadow: '8px 8px 0px 0px #31EF07' } 
  },
  { 
    label: 'billing', 
    href: '/billing', 
    rotation: 6, 
    hoverStyles: { bgColor: '#E3E2DE', textColor: '#1B0E0D', shadow: '8px 8px 0px 0px #C72A09' } 
  },
  { 
    label: 'appointments', 
    href: '/appointments', 
    rotation: -2, 
    hoverStyles: { bgColor: '#31EF07', textColor: '#1B0E0D', shadow: '8px 8px 0px 0px #E3E2DE' } 
  },
  { 
    label: 'pharmacy', 
    href: '/pharmacy', 
    rotation: 5, 
    hoverStyles: { bgColor: '#1B0E0D', textColor: '#E3E2DE', shadow: '8px 8px 0px 0px #31EF07' } 
  },
  { 
    label: 'laboratory', 
    href: '/laboratory', 
    rotation: -5, 
    hoverStyles: { bgColor: '#C72A09', textColor: '#E3E2DE', shadow: '8px 8px 0px 0px #1B0E0D' } 
  }
];

export default function Search() {
  const [query, setQuery] = useState('');
  const bubblesRef = useRef<HTMLAnchorElement[]>([]);
  const labelRefs = useRef<HTMLSpanElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);
    
    if (!bubbles.length) return;

    gsap.set(bubbles, { scale: 0, transformOrigin: '50% 50%' });
    gsap.set(labels, { y: 24, autoAlpha: 0 });

    bubbles.forEach((bubble, i) => {
      const delay = i * 0.12 + gsap.utils.random(-0.05, 0.05);
      const tl = gsap.timeline({ delay: delay + 0.2 });
      tl.to(bubble, {
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.5)'
      });
      if (labels[i]) {
        tl.to(
          labels[i],
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power3.out'
          },
          '-=0.5'
        );
      }
    });
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const bubbles = bubblesRef.current.filter(Boolean);
      const isDesktop = window.innerWidth >= 900;
      bubbles.forEach((bubble, i) => {
        const item = SUGGESTED_KEYWORDS[i];
        if (bubble && item) {
          const rotation = isDesktop ? item.rotation : 0;
          gsap.set(bubble, { rotation });
        }
      });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.toLowerCase();
    if (q.includes('emerg') || q.includes('trauma') || q.includes('911')) navigate('/emergency');
    else if (q.includes('bill') || q.includes('pay') || q.includes('invoice')) navigate('/billing');
    else if (q.includes('appoint') || q.includes('schedule') || q.includes('doctor')) navigate('/appointments');
    else if (q.includes('pharm') || q.includes('drug') || q.includes('med')) navigate('/pharmacy');
    else if (q.includes('lab') || q.includes('test') || q.includes('blood')) navigate('/laboratory');
    else if (q.includes('admin') || q.includes('dashboard')) navigate('/admin');
    else if (q.includes('patient') || q.includes('portal')) navigate('/patient');
    else if (q.includes('service')) navigate('/services');
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-general flex flex-col">
      <style>{`
        @media (min-width: 900px) {
          .pill-link {
            transform: rotate(var(--item-rot));
          }
          .pill-link:hover {
            transform: rotate(var(--item-rot)) scale(1.06);
            background: var(--hover-bg) !important;
            color: var(--hover-color) !important;
            box-shadow: var(--hover-shadow) !important;
          }
          .pill-link:active {
            transform: rotate(var(--item-rot)) scale(0.94);
          }
        }
        @media (max-width: 899px) {
          .pill-col {
            flex: 0 0 100% !important;
            margin-left: 0 !important;
          }
          .pill-link {
            font-size: clamp(1.2rem, 3vw, 4rem);
            padding: clamp(1rem, 2vw, 2rem) 0;
            min-height: 80px !important;
          }
          .pill-link:hover {
            transform: scale(1.06);
            background: var(--hover-bg) !important;
            color: var(--hover-color) !important;
            box-shadow: var(--hover-shadow) !important;
          }
          .pill-link:active {
            transform: scale(0.94);
          }
        }
        .pill-list .pill-col:nth-child(4):nth-last-child(2) {
          margin-left: calc(100% / 6);
        }
        .pill-list .pill-col:nth-child(4):last-child {
          margin-left: calc(100% / 3);
        }
      `}</style>
      
      <div className="flex-1 max-w-6xl w-full mx-auto px-6 pt-32 pb-20">
        
        {/* Search Bar Section */}
        <section className="mb-20 max-w-3xl mx-auto text-center">
          <h1 className="font-clash text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-none mb-8">
            Global Search
          </h1>
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-0 bg-primary translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
            <div className="relative flex items-center bg-background border-4 border-foreground overflow-hidden">
              <div className="pl-6 text-foreground">
                <SearchIcon size={32} strokeWidth={3} />
              </div>
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH PATIENTS, SERVICES, OR BILLS..."
                className="w-full bg-transparent p-6 font-mono text-xl uppercase tracking-widest text-foreground placeholder:text-foreground/30 focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-foreground text-background px-8 py-6 font-clash text-2xl font-bold tracking-widest uppercase hover:bg-[#31EF07] hover:text-foreground transition-colors border-l-4 border-foreground"
              >
                GO
              </button>
            </div>
          </form>
        </section>

        {/* Suggested Keywords Section (Bubble Menu UI) */}
        <section className="mt-12">
          <h2 className="font-mono text-center text-sm font-bold tracking-widest uppercase text-foreground/50 mb-12">
            Most Frequently Accessed Modules
          </h2>
          
          <div className="flex items-center justify-center">
            <ul
              className="pill-list list-none m-0 p-0 w-full flex flex-wrap gap-x-0 gap-y-4"
            >
              {SUGGESTED_KEYWORDS.map((item, idx) => (
                <li
                  key={idx}
                  className="pill-col flex justify-center items-stretch [flex:0_0_calc(100%/3)] box-border"
                >
                  <a
                    href={item.href}
                    aria-label={item.label}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.href);
                    }}
                    className="pill-link w-[90%] rounded-[999px] no-underline flex items-center justify-center relative transition-all duration-300 ease-in-out box-border whitespace-nowrap overflow-hidden border-4 border-foreground shadow-[4px_4px_0_0_#1B0E0D] bg-background text-foreground"
                    style={
                      {
                        ['--item-rot']: `${item.rotation}deg`,
                        ['--hover-bg']: item.hoverStyles.bgColor,
                        ['--hover-color']: item.hoverStyles.textColor,
                        ['--hover-shadow']: item.hoverStyles.shadow,
                        minHeight: '120px',
                        padding: '1rem 0',
                        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                        fontWeight: 700,
                        lineHeight: 1,
                        willChange: 'transform',
                      } as CSSProperties
                    }
                    ref={el => {
                      if (el) bubblesRef.current[idx] = el;
                    }}
                  >
                    <span
                      className="pill-label inline-block font-clash uppercase tracking-tighter"
                      style={{
                        willChange: 'transform, opacity',
                      }}
                      ref={el => {
                        if (el) labelRefs.current[idx] = el;
                      }}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

      </div>
      <Footer />
    </div>
  );
}
