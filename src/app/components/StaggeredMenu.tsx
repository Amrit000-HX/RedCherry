import React, { useCallback, useLayoutEffect, useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router';
import { gsap } from 'gsap';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logo?: React.ReactNode;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  isFixed?: boolean;
  changeMenuColorOnOpen?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#C72A09', '#31EF07', '#1B0E0D'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logo,
  menuButtonColor = 'currentColor',
  openMenuButtonColor = '#E3E2DE',
  changeMenuColorOnOpen = true,
  accentColor = '#31EF07',
  isFixed = true,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose
}) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const openRef = useRef(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const plusV2Ref = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);
  
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const h1 = plusHRef.current;
      const h2 = plusVRef.current;
      const h3 = plusV2Ref.current;
      const icon = iconRef.current;
      
      if (!panel || !h1 || !h2 || !h3 || !icon) return;

      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[];
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen });
      
      // Setup the 3 horizontal lines (hamburger)
      gsap.set(h1, { y: -6, transformOrigin: '50% 50%' });
      gsap.set(h2, { y: 0, opacity: 1, transformOrigin: '50% 50%' });
      gsap.set(h3, { y: 6, transformOrigin: '50% 50%' });
      
      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const layerStates = layers.map(el => ({ el, start: Number(gsap.getProperty(el, 'xPercent')) }));
    const panelStart = Number(gsap.getProperty(panel, 'xPercent'));

    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.15;
      tl.to(
        itemEls,
        { 
          yPercent: 0, 
          rotate: 0, 
          duration: 1, 
          ease: 'power4.out', 
          stagger: { each: 0.1, from: 'start' } 
        },
        itemsStart
      );
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;
      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();
    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.35,
      ease: 'power3.in',
      stagger: {
        each: 0.05,
        from: 'end'
      },
      overwrite: 'auto',
      onComplete: () => {
        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const h1 = plusHRef.current;
    const h2 = plusVRef.current;
    const h3 = plusV2Ref.current;
    if (!h1 || !h2 || !h3) return;

    spinTweenRef.current?.kill();
    if (opening) {
      // Convert to X
      spinTweenRef.current = gsap.timeline({ defaults: { ease: 'power4.out' } })
        .to(h2, { opacity: 0, duration: 0.2 }, 0)
        .to(h1, { y: 0, rotate: 45, duration: 0.5 }, 0)
        .to(h3, { y: 0, rotate: -45, duration: 0.5 }, 0);
    } else {
      // Revert to hamburger
      spinTweenRef.current = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h1, { y: -6, rotate: 0, duration: 0.35 }, 0)
        .to(h3, { y: 6, rotate: 0, duration: 0.35 }, 0)
        .to(h2, { opacity: 1, duration: 0.2 }, 0.15);
    }
  }, []);

  const animateColor = useCallback((opening: boolean) => {
    const btn = toggleBtnRef.current;
    if (!btn) return;
    colorTweenRef.current?.kill();
    
    if (changeMenuColorOnOpen) {
      const targetColor = opening ? openMenuButtonColor : menuButtonColor;
      colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
    }
  }, [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]);

  const toggleMenu = useCallback((forceState?: boolean) => {
    const target = forceState !== undefined ? forceState : !openRef.current;
    if (target === openRef.current) return;
    
    openRef.current = target;
    setOpen(target);
    
    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }
    
    animateIcon(target);
    animateColor(target);
  }, [playOpen, playClose, animateIcon, animateColor, onMenuOpen, onMenuClose]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    toggleMenu(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      toggleMenu(false);
    }, 300);
  };

  useEffect(() => {
    if (!closeOnClickAway || !open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node) && 
          toggleBtnRef.current && !toggleBtnRef.current.contains(event.target as Node)) {
        toggleMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeOnClickAway, open, toggleMenu]);

  return (
    <>
      {/* The Toggle Button (Three Horizontal Lines) replacing the phone icon */}
      <button
        ref={toggleBtnRef}
        onClick={() => toggleMenu()}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative hover:text-[#31EF07] transition-colors focus:outline-none z-[101] w-6 h-6 flex items-center justify-center"
        aria-expanded={open}
        aria-label="Open sidebar"
      >
        <div ref={iconRef} className="relative w-5 h-4">
          <span ref={plusHRef} className="absolute top-1/2 left-0 w-full h-[2px] bg-current" />
          <span ref={plusVRef} className="absolute top-1/2 left-0 w-full h-[2px] bg-current" />
          <span ref={plusV2Ref} className="absolute top-1/2 left-0 w-full h-[2px] bg-current" />
        </div>
      </button>

      {/* The Menu Panel */}
      {createPortal(
        <div 
          className={cn(
            "sm-scope overflow-hidden select-none font-general",
            isFixed ? "fixed inset-0 z-[100] pointer-events-none" : "relative w-full h-full min-h-[600px] pointer-events-none",
            className
          )}
          onMouseEnter={() => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            className="staggered-menu-wrapper w-full h-full pointer-events-none"
            style={{ '--sm-accent': accentColor } as React.CSSProperties}
            data-position={position}
          >
            {/* Layer Backgrounds */}
            <div ref={preLayersRef} className={cn(
              "sm-prelayers absolute top-0 bottom-0 pointer-events-none z-[5] w-[100vw] sm:w-[50vw] md:w-[40vw] lg:w-[30vw]",
              position === 'left' ? 'left-0' : 'right-0'
            )}>
              {colors.slice(0, -1).map((c, i) => (
                <div 
                  key={i} 
                  className="sm-prelayer absolute inset-0 border-l-4 border-foreground" 
                  style={{ background: c }} 
                />
              ))}
            </div>

            {/* Menu Panel */}
            <aside
              ref={panelRef}
              className={cn(
                "staggered-menu-panel absolute top-0 bottom-0 z-10 pointer-events-auto flex flex-col pt-32 pb-12 px-8 sm:px-16 overflow-y-auto w-[100vw] sm:w-[50vw] md:w-[40vw] lg:w-[30vw] border-l-4 border-foreground",
                position === 'left' ? 'left-0' : 'right-0'
              )}
              style={{ background: colors[colors.length - 1] }}
            >
              <div className="flex-1 flex flex-col">
                <nav>
                  <ul className="flex flex-col gap-6 list-none p-0 m-0">
                    {items.map((item, idx) => (
                      <li key={idx} className="overflow-hidden">
                        <a
                          href={item.link}
                          onClick={(e) => {
                            if (item.link.startsWith('/')) {
                              e.preventDefault();
                              toggleMenu(false);
                              setTimeout(() => navigate(item.link), 350);
                            }
                          }}
                          className="group relative flex items-baseline gap-4 no-underline"
                          aria-label={item.ariaLabel}
                        >
                          {displayItemNumbering && (
                            <span className="font-mono text-sm font-bold opacity-50 translate-y-[-0.5rem] text-[#E3E2DE]">
                              {(idx + 1).toString().padStart(2, '0')}
                            </span>
                          )}
                          <span className="sm-panel-itemLabel inline-block font-clash font-bold text-4xl sm:text-5xl md:text-6xl text-[#E3E2DE] uppercase tracking-tighter transition-colors group-hover:text-[var(--sm-accent)]">
                            {item.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {displaySocials && socialItems.length > 0 && (
                  <div className="mt-auto pt-16">
                    <h3 className="sm-socials-title font-mono text-xs font-bold uppercase tracking-widest mb-6 text-[#E3E2DE]/50">Directory</h3>
                    <ul className="flex flex-wrap gap-x-8 gap-y-4 list-none p-0 m-0">
                      {socialItems.map((social, i) => (
                        <li key={i}>
                          <a
                            href={social.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sm-socials-link font-mono text-sm font-bold text-[#E3E2DE] no-underline hover:text-[var(--sm-accent)] hover:underline transition-colors py-1 inline-block uppercase tracking-widest"
                          >
                            {social.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default StaggeredMenu;
