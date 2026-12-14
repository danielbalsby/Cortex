// Cortex' mærke: hvidt C med en kerne på accentfarven. Samme tegning som faneikonet i index.html.
export function Logo() {
  return (
    <strong className="logo">
      <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="8" fill="var(--accent)" />
        <path d="M21.9 10.1A8.4 8.4 0 1 0 21.9 21.9" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="16" cy="16" r="2.3" fill="#fff" />
      </svg>
      <span>Cortex</span>
    </strong>
  );
}
