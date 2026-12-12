import './Logo.css';

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className = '', compact = false }: LogoProps) {
  return (
    <span className={`logo ${className}`.trim()}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none">
          <rect x="5.5" y="2.5" width="13" height="19" rx="3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M9 7h6M9 10.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="12" cy="17" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__title">Сборка ПК</span>
        {!compact && <span className="logo__sub">сборка · апгрейд · ремонт</span>}
      </span>
    </span>
  );
}
