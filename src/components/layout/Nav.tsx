'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const NAV_LINKS: { href: string; label: string; section: string }[] = [
  { href: '/#about',      label: 'About',      section: 'about'      },
  { href: '/#services',   label: 'Services',   section: 'services'   },
  { href: '/#experience', label: 'Experience', section: 'experience' },
  { href: '/#projects',   label: 'Projects',   section: 'projects'   },
  { href: '/#ventures',   label: 'Ventures',   section: 'ventures'   },
  { href: '/blog',        label: 'Blog',       section: 'blog'       },
  { href: '/#contact',    label: 'Contact',    section: 'contact'    },
];

export function Nav({ social }: { social: any }) {
  const github = social?.github || 'https://github.com/aladilashrafi';
  const linkedin = social?.linkedin || 'https://www.linkedin.com/in/al-adil-ashrafi/';

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inView, setInView] = useState('');
  const pathname = usePathname();
  const active = pathname.startsWith('/blog') ? 'blog' : pathname.startsWith('/projects/') ? 'projects' : inView;

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Highlight the menu item for the section in the middle of the screen.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.section);
    const sections = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (sections.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setInView(ids.find((id) => visible.has(id)) ?? '');
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // While the mobile menu is open, stop the page scrolling and let Escape close it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <nav aria-label="Main"
        className={`fixed top-0 left-0 right-0 z-[70] h-20 transition-all duration-300 flex items-center justify-between px-6 xl:px-16 ${
          scrolled ? 'bg-[rgba(var(--color-bg-2),0.85)] dark:bg-[rgba(11,22,34,0.85)] bg-bg-2/85 backdrop-blur-md border-b border-[rgba(1,156,255,0.08)]' : 'bg-transparent'
        }`}
      >
        <Link href="/" className="font-display font-extrabold text-[1.15rem] text-text tracking-tight whitespace-nowrap group inline-flex items-center min-h-11">
          Al Adil&nbsp;<span className="text-blue group-hover:text-text transition-colors duration-300">Ashrafi</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-9">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active === link.section ? 'true' : undefined}
                className={`nav-link font-mono text-[0.7rem] tracking-[0.08em] uppercase transition-colors duration-200 hover:text-blue ${active === link.section ? 'text-blue' : 'text-muted'}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Socials & CTA */}
        {mounted && (
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-4 border-r border-[rgba(1,156,255,0.15)] pr-6 mr-1">
              <ThemeToggle />
              <a 
                href={github} 
                target="_blank" 
                rel="noreferrer" 
                className="text-muted hover:text-blue transition-colors"
                aria-label="GitHub"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a 
                href={linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="text-muted hover:text-blue transition-colors"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
            
            <Link
              href="/#contact"
              className="btn-clip inline-flex items-center gap-2 bg-blue text-white font-mono text-[0.7rem] tracking-[0.1em] uppercase whitespace-nowrap px-5 xl:px-7 py-3 transition-all duration-200 hover:bg-[#0088e0] hover:-translate-y-0.5"
              style={{ borderRadius: '2px' }}
            >
              Let's Work <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        {!mounted && (
          <div className="hidden lg:block">
            <Link
              href="/#contact"
              className="btn-clip inline-flex items-center gap-2 bg-blue text-white font-mono text-[0.7rem] tracking-[0.1em] uppercase whitespace-nowrap px-5 xl:px-7 py-3 transition-all duration-200 hover:bg-[#0088e0]"
              style={{ borderRadius: '2px' }}
            >
              Let's Work <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        )}

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="w-11 h-11 flex flex-col items-end justify-center gap-1.5"
          >
          <span className={`h-0.5 bg-blue transition-all duration-300 ${menuOpen ? 'w-8 rotate-45 translate-y-2' : 'w-7'}`} />
          <span className={`h-0.5 bg-blue transition-all duration-300 ${menuOpen ? 'opacity-0' : 'w-5'}`} />
            <span className={`h-0.5 bg-blue transition-all duration-300 ${menuOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-8'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`fixed inset-0 z-[60] bg-bg-2 flex flex-col items-center pt-32 pb-20 justify-start gap-8 transition-transform duration-300 ease-out overflow-y-auto lg:hidden ${
          menuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="font-display font-bold text-2xl text-text hover:text-blue transition-colors"
          >
            {link.label}
          </Link>
        ))}
        
        <div className="flex gap-6 mt-4">
          <a aria-label="GitHub" href={github} target="_blank" rel="noreferrer" className="text-muted hover:text-blue transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
          </a>
          <a aria-label="LinkedIn" href={linkedin} target="_blank" rel="noreferrer" className="text-muted hover:text-blue transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>

        <Link
          href="/#contact"
          onClick={() => setMenuOpen(false)}
          className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-blue border border-blue px-10 py-4 mt-4"
          style={{ borderRadius: '2px' }}
        >
          Let's Work <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </>
  );
}
