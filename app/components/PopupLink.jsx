'use client';

export default function PopupLink({
  href,
  children,
  width = 400,
  height = 300,
  title = 'Booker'
}) {
  function onClick(e) {
    e.preventDefault();
    const left = Math.max(0, Math.round((window.screen.width - width) / 2));
    const top  = Math.max(0, Math.round((window.screen.height - height) / 2));
    const features = [
      'popup=yes',
      'noopener',
      'noreferrer',
      `width=${width}`,
      `height=${height}`,
      `left=${left}`,
      `top=${top}`,
      'resizable=yes',
      'scrollbars=yes',
      'toolbar=no',
      'location=no',
      'status=no',
      'menubar=no'
    ].join(',');

    const w = window.open(href, title, features);
    if (w) w.opener = null; // extra safety
  }

  return (
    <a href={href} onClick={onClick} className="underline">
      {children}
    </a>
  );
}
