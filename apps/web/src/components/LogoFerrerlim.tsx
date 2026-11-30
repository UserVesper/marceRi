export function LogoFerrerlim({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#1b1815" stroke="rgba(217, 119, 6, 0.3)" strokeWidth="1.2" />
      <path d="M10 11H26" stroke="#f5f1eb" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 18H21" stroke="#d97706" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M10 25H17" stroke="#f5f1eb" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="26" cy="25" r="2.2" fill="#d97706" />
    </svg>
  );
}
