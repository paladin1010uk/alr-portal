'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import EmailContextSwitcher from '../../app/components/EmailContextSwitcher';
import RevertDashboardLink from '../../app/components/RevertDashboardLink';

export default function SiteHeader({ email, isInternal, viewAsActive }) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    function onKey(e){ if (e.key === 'Escape') setOpen(false); }
    function onClick(e){ if (open && panelRef.current && !panelRef.current.contains(e.target)) setOpen(false); }
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('mousedown', onClick); };
  }, [open]);

  // non-dashboard links
  const LINKS = [
    { href: '/events',    label: 'Events' },
    { href: '/billing',   label: 'Billing' },
    { href: '/contactus', label: 'Contact Us' },
    { href: '/logout',    label: 'Logout' },
  ];

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/Logo/alrportallogo.jpg" alt="ALR" className="h-7 w-auto" />
          <span className="hidden sm:inline font-semibold">{email ?? 'Signed out'}</span>
          {isInternal ? <div className="hidden lg:block"><EmailContextSwitcher /></div> : null}
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          {/* Dashboard / Revert */}
          {viewAsActive ? (
            <RevertDashboardLink to="/" />
          ) : (
            <Link href="/" className="underline-offset-4 hover:underline">Dashboard</Link>
          )}
          {/* Other links */}
          {LINKS.map(i => (
            <Link key={i.href} href={i.href} className="underline-offset-4 hover:underline">
              {i.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded border"
        >
          <span className="sr-only">Toggle menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Mobile panel */}
      <div id="mobile-nav" ref={panelRef} className={`md:hidden ${open ? 'block' : 'hidden'} border-t bg-white`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-medium">{email ?? 'Signed out'}</span>
            {isInternal ? <EmailContextSwitcher /> : null}
          </div>

          <div className="flex flex-col gap-2 text-sm">
            {/* Dashboard / Revert */}
            {viewAsActive ? (
              // optional: close the menu after click; add className for link look
              <RevertDashboardLink to="/" />
            ) : (
              <Link href="/" className="py-1" onClick={() => setOpen(false)}>Dashboard</Link>
            )}

            {/* Other links */}
            {LINKS.map(i => (
              <Link key={i.href} href={i.href} className="py-1" onClick={() => setOpen(false)}>
                {i.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
