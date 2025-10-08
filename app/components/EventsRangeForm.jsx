'use client';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function EventsRangeForm({ initial = 'all' }) {
  const formRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();

  // When a radio changes, update ?range=... and refresh
  function onChange(e) {
    const value = e.target.value;
    const params = new URLSearchParams(search?.toString() || '');
    if (value === 'all') params.delete('range');
    else params.set('range', value);

    router.replace(`${pathname}?${params.toString()}`);
    router.refresh(); // triggers server fetch again
  }

  // Keep the radios in sync with current URL
  useEffect(() => {
    if (!formRef.current) return;
    const cur = search.get('range') || 'all';
    const el = formRef.current.querySelector(`input[value="${cur}"]`);
    if (el) el.checked = true;
  }, [search]);

  return (
    <form ref={formRef} className="flex items-center gap-6 text-sm">
      <span className="font-medium">Show:</span>

      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" name="range" value="all"    onChange={onChange} />
        <span>All events</span>
      </label>

      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" name="range" value="future" onChange={onChange} />
        <span>Future only</span>
      </label>

      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input type="radio" name="range" value="past"   onChange={onChange} />
        <span>Past only</span>
      </label>
    </form>
  );
}
