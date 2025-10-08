// app/components/EventsClient.jsx
'use client';

import { useEffect, useMemo, useState } from 'react';

function todayYMDLocal() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`; // YYYY-MM-DD (local)
}

export default function EventsClient({ rows, defaultRange = 'all' }) {
  // Pick up ?range= from URL if present, else default
  const [range, setRange] = useState(defaultRange);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const v = (params.get('range') || defaultRange).toLowerCase();
    if (v !== range) setRange(v);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onChange(e) {
    const v = e.target.value;
    setRange(v);
    // Update the URL WITHOUT navigation/reload
    const url = new URL(window.location.href);
    if (v === 'all') url.searchParams.delete('range');
    else url.searchParams.set('range', v);
    window.history.replaceState(null, '', url.toString());
  }

  const today = todayYMDLocal();

  const filtered = useMemo(() => {
    if (!Array.isArray(rows) || rows.length === 0) return [];
    return rows.filter((r) => {
      const start = r.startDate || '';
      const end = r.endDate || start || '';
      if (range === 'future') return (end || start) >= today;
      if (range === 'past')   return (end || start) <  today;
      return true; // all
    });
  }, [rows, range, today]);

  return (
    <div className="space-y-4">
      {/* Radio selector */}
      <form className="flex items-center gap-6 text-sm">
        <span className="font-medium">Show:</span>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" name="range" value="all" checked={range === 'all'} onChange={onChange}/>
          <span>All events</span>
        </label>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" name="range" value="future" checked={range === 'future'} onChange={onChange}/>
          <span>Future only</span>
        </label>

        <label className="inline-flex items-center gap-2 cursor-pointer">
          <input type="radio" name="range" value="past" checked={range === 'past'} onChange={onChange}/>
          <span>Past only</span>
        </label>
      </form>

      {/* Table */}
      <div className="overflow-x-auto rounded border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left">Event Id</th>
              <th className="px-3 py-2 text-left">Date</th>
              <th className="px-3 py-2 text-left">Venue</th>
              <th className="px-3 py-2 text-left">Band</th>
              <th className="px-3 py-2 text-left">Booker</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.mondayId} className="border-t">
                <td className="px-3 py-2">{r.eventId}</td>
                <td className="px-3 py-2">{r.dates}</td>
                <td className="px-3 py-2">{r.venue}</td>
                <td className="px-3 py-2">{r.band}</td>
                <td className="px-3 py-2">{r.booker}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-6 text-center text-gray-500">
                  No events in this range.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
