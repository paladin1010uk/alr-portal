'use client';
import { useState } from 'react';

export default function EmailContextSwitcher({ initialEmail }) {
  const [email, setEmail] = useState(initialEmail || '');

  async function onSubmit(e) {
    e.preventDefault();
    const fd = new FormData();
    fd.set('email', email);
    await fetch('/api/auth/set-context-email', { method: 'POST', body: fd, credentials: 'include' });
    location.reload(); // reload to apply new context in server render
  }

  return (
    <form action="/view-as/set" method="GET" className="flex gap-2 items-center">
      <label htmlFor="ctxEmail" className="sr-only">View as </label>
      <input
       id="ctxEmail"
        name="email"
        type="email"
        placeholder="customer@example.com"
        autoComplete="off"
        className="border rounded px-2 py-1 text-sm"
        required
      />
      <button type="submit" className="text-sm px-3 py-1 rounded bg-black text-white">
        Apply
      </button>
    </form>
  );
}
