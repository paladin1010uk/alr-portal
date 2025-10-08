// app/layout.jsx
import "../globals.css";
import { getEffectiveEmail, getSessionEmail, isALR } from '../../src/lib/session'
import SiteHeader from "../../app/components/SiteHeader";

export const metadata = {
  title: "ALR Client Portal",
  description: "Events, Billing",
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PortalLayout({ children }) {
  const [effective, session] = await Promise.all([getEffectiveEmail(), getSessionEmail()]);
  console.log(`Effective: ${effective}   Session: ${session}`)
  const internal = isALR(effective);
  const viewAsActive = effective && session && effective.toLowerCase() !== session.toLowerCase();
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {/* Header */}
         <SiteHeader   key={effective ?? 'anon'} email={effective} isInternal={internal} viewAsActive={viewAsActive} />
        {/* Page content */}
        <main className="max-w-6xl mx-auto px-4 py-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between text-sm">
            <span>© {new Date().getFullYear()} ALR Music</span>
            <span className="opacity-60">v1.0</span>
          </div>
        </footer>
      </body>
    </html>
  );
}

