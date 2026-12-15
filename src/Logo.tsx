// Cortex' mærke: én bølget linje (en gyrus) i en cirkel i accentfarven. Samme tegning som faneikonet i index.html.
export function Logo() {
  return (
    <strong className="logo">
      <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="16" fill="var(--accent)" />
        <path
          d="M6.5 19c2.2-6 5.6-6 7-1.5s4.6 4.5 6 0 4.4-5 6.2-1"
          fill="none"
          stroke="#fff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>Cortex</span>
    </strong>
  );
}
