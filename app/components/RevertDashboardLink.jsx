// RevertDashboardLink.jsx
'use client';
import { useRouter } from 'next/navigation';
export default function RevertDashboardLink({ to='/', onDone, className='underline-offset-4 hover:underline' }) {
  const router = useRouter();
  return (
    <button
      onClick={async () => {
        await fetch(`/view-as/revert?to=${encodeURIComponent(to)}`, { cache: 'no-store' });
        if (onDone) onDone();
        router.replace(to);
        router.refresh();
      }}
      className={className}
    >
      Dashboard (revert)
    </button>
  );
}
