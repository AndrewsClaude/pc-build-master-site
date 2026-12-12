import { Icon } from './Icon';
import './HeroVisual.css';

type FanProps = {
  cx: number;
  cy: number;
  r: number;
  duration?: number;
  accent?: boolean;
};

function Fan({ cx, cy, r, duration = 28, accent = false }: FanProps) {
  const blades = Array.from({ length: 5 }, (_, index) => (
    <path
      key={index}
      d={`M0 ${-r * 0.12} C ${r * 0.2} ${-r * 0.72} ${r * 0.74} ${-r * 0.56} ${r * 0.66} ${-r * 0.1} C ${r * 0.62} ${r * 0.26} ${r * 0.3} ${r * 0.36} 0 ${r * 0.26} Z`}
      fill={accent ? 'url(#hv-blade-accent)' : 'url(#hv-blade)'}
      opacity="0.85"
      transform={`rotate(${index * 72})`}
    />
  ));

  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r + 6} fill="#081625" stroke="#23425f" strokeWidth="1.3" />
      <circle r={r + 2} fill="none" stroke={accent ? '#2a6685' : '#1b334a'} strokeWidth="1" />
      <g className="hv-fan__blades" style={{ animationDuration: `${duration}s` }}>
        {blades}
      </g>
      <circle r={r * 0.24} fill="#122a42" stroke="#3d6a92" strokeWidth="1" />
      <circle r={r * 0.09} fill={accent ? '#5ee6f5' : '#3a7fa8'} />
    </g>
  );
}

export function HeroVisual() {
  return (
    <div
      className="hero-visual"
      aria-hidden="true"
    >
      <div className="hero-visual__card">
        <div className="hero-visual__top">
          <span className="hero-visual__label">
            <Icon name="cpu" size={14} />
            Конфигурация под задачу
          </span>
        </div>

        <svg className="hero-visual__svg" viewBox="0 0 500 430" fill="none" role="presentation">
          <defs>
            <linearGradient id="hv-case" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1b2f4b" />
              <stop offset="0.55" stopColor="#0d1b2d" />
              <stop offset="1" stopColor="#081321" />
            </linearGradient>
            <linearGradient id="hv-glass" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0" stopColor="#17395f" stopOpacity="0.5" />
              <stop offset="1" stopColor="#071322" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="hv-board" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#12283f" />
              <stop offset="1" stopColor="#0b1a2c" />
            </linearGradient>
            <linearGradient id="hv-metal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#284663" />
              <stop offset="1" stopColor="#13263c" />
            </linearGradient>
            <linearGradient id="hv-blade" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#1a3a5c" />
              <stop offset="1" stopColor="#2b5c87" />
            </linearGradient>
            <linearGradient id="hv-blade-accent" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#1d4f74" />
              <stop offset="1" stopColor="#3b8fae" />
            </linearGradient>
            <linearGradient id="hv-accent" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#35d3ec" />
            </linearGradient>
            <radialGradient id="hv-ambient">
              <stop offset="0" stopColor="#2c6be0" stopOpacity="0.4" />
              <stop offset="1" stopColor="#2c6be0" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hv-sheen">
              <stop offset="0" stopColor="#9dccff" stopOpacity="0.18" />
              <stop offset="1" stopColor="#9dccff" stopOpacity="0" />
            </radialGradient>
            <filter id="hv-soft" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
            <filter id="hv-glow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          <ellipse cx="242" cy="224" rx="196" ry="208" fill="url(#hv-ambient)" />
          <ellipse cx="244" cy="416" rx="138" ry="10" fill="#000000" opacity="0.55" filter="url(#hv-soft)" />

          {/* case */}
          <rect
            x="112"
            y="14"
            width="240"
            height="398"
            rx="24"
            fill="url(#hv-case)"
            stroke="#2b4a6d"
            strokeWidth="1.5"
          />
          <path d="M138 15h188" stroke="#3d6b96" strokeWidth="1" opacity="0.55" />

          {/* power button + top bezel details */}
          <circle cx="327" cy="23" r="3.4" fill="#0a1725" stroke="#3c648a" />
          <circle cx="327" cy="23" r="1.4" fill="#57e3f2" />
          <path d="M124 22h176" stroke="#1c3650" strokeWidth="1" opacity="0.8" />

          {/* glass panel */}
          <rect
            x="127"
            y="31"
            width="210"
            height="364"
            rx="15"
            fill="url(#hv-glass)"
            stroke="#2f5378"
            strokeWidth="1"
            opacity="0.98"
          />
          <polygon points="132,36 188,36 150,390 132,390" fill="url(#hv-sheen)" opacity="0.45" />
          <circle cx="135" cy="39" r="1.6" fill="#6a8caa" opacity="0.8" />
          <circle cx="329" cy="39" r="1.6" fill="#6a8caa" opacity="0.8" />
          <circle cx="135" cy="387" r="1.6" fill="#6a8caa" opacity="0.7" />
          <circle cx="329" cy="387" r="1.6" fill="#6a8caa" opacity="0.7" />

          {/* motherboard */}
          <rect x="212" y="52" width="116" height="288" rx="10" fill="url(#hv-board)" stroke="#1f3b5c" />
          <path
            d="M220 70h24v18h34M220 102h16v34h42M224 298h58M224 308h82M226 58h72"
            stroke="#1e4266"
            strokeWidth="0.9"
            opacity="0.9"
          />
          <rect x="228" y="166" width="18" height="12" rx="2" fill="#1c3b5a" stroke="#2d5478" strokeWidth="0.7" />
          <rect x="228" y="184" width="10" height="10" rx="2" fill="#18334e" stroke="#2a4c6c" strokeWidth="0.7" />
          <circle cx="310" cy="300" r="3.4" fill="#0d2033" stroke="#2b5074" strokeWidth="0.8" />

          {/* CPU cooler */}
          <rect x="230" y="88" width="72" height="72" rx="9" fill="#0d1d30" stroke="#24445f" />
          <circle cx="266" cy="124" r="47" fill="none" stroke="#265578" strokeWidth="0.8" opacity="0.6" />
          <Fan cx={266} cy={124} r={34} duration={26} accent />

          {/* RAM sticks */}
          <g>
            <rect x="298" y="72" width="8" height="64" rx="3" fill="#1a3552" stroke="#31587d" strokeWidth="0.8" />
            <rect x="299.5" y="73" width="5" height="7" rx="1.5" fill="#2bb8d6" opacity="0.85" />
            <rect x="309" y="72" width="8" height="64" rx="3" fill="#1a3552" stroke="#31587d" strokeWidth="0.8" />
            <rect x="310.5" y="73" width="5" height="7" rx="1.5" fill="#2bb8d6" opacity="0.85" />
            <rect x="320" y="72" width="8" height="64" rx="3" fill="#1a3552" stroke="#31587d" strokeWidth="0.8" />
            <rect x="321.5" y="73" width="5" height="7" rx="1.5" fill="#2bb8d6" opacity="0.85" />
          </g>

          {/* GPU */}
          <rect x="218" y="196" width="106" height="62" rx="8" fill="url(#hv-metal)" stroke="#35608a" />
          <rect x="218" y="196" width="9" height="62" rx="4" fill="#1b3a57" />
          <rect x="230" y="200" width="88" height="2.5" rx="1.25" fill="url(#hv-accent)" opacity="0.8" />
          <Fan cx={246} cy={231} r={16} duration={32} />
          <Fan cx={288} cy={231} r={16} duration={32} />
          <rect x="232" y="205" width="6" height="4" rx="1" fill="#0c1d2f" stroke="#2d5478" strokeWidth="0.6" />
          <rect x="316" y="204" width="4" height="8" rx="1" fill="#0b1a2b" stroke="#2d5478" strokeWidth="0.6" />

          {/* front intake fans */}
          <Fan cx={172} cy={108} r={29} duration={34} accent />
          <Fan cx={172} cy={196} r={29} duration={38} />
          <Fan cx={172} cy={284} r={29} duration={42} />

          {/* bottom shroud */}
          <path
            d="M127 326h210v54a15 15 0 0 1-15 15H142a15 15 0 0 1-15-15Z"
            fill="#0a1727"
            stroke="#1d3550"
          />
          <path d="M144 348h58M144 356h42" stroke="#1d3550" strokeWidth="1" opacity="0.9" />
          <rect x="252" y="344" width="64" height="24" rx="4" fill="#0c1b2c" stroke="#1d3550" strokeWidth="0.8" />
          <path d="M260 352h48M260 358h48" stroke="#1e3a56" strokeWidth="0.8" />

          {/* light strip + cable */}
          <rect
            x="330"
            y="64"
            width="2.6"
            height="244"
            rx="1.3"
            fill="url(#hv-accent)"
            opacity="0.95"
            filter="url(#hv-glow)"
          />
          <path
            d="M298 58C318 74 324 104 320 138"
            stroke="#2d5b83"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M220 158C210 176 214 190 224 198"
            stroke="#2d5b83"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.55"
          />

          {/* case feet */}
          <rect x="140" y="410" width="46" height="7" rx="3" fill="#0a1524" />
          <rect x="278" y="410" width="46" height="7" rx="3" fill="#0a1524" />

          {/* technical accents */}
          <circle cx="266" cy="124" r="56" stroke="#35d3ec" strokeWidth="0.6" opacity="0.16" />
          <circle cx="360" cy="88" r="2" fill="#35d3ec" opacity="0.5" />
          <path d="M368 88h14M375 81v14" stroke="#2f5f86" strokeWidth="1" opacity="0.7" />
          <circle cx="378" cy="330" r="1.6" fill="#3b82f6" opacity="0.6" />
          <circle cx="92" cy="310" r="1.6" fill="#3b82f6" opacity="0.45" />
        </svg>

      </div>

      <div className="float-card float-card--purpose">
        <span className="float-card__icon">
          <Icon name="gamepad" size={17} />
        </span>
        <span className="float-card__text">
          <strong>Для чего</strong>
          <span>игры, работа, учёба</span>
        </span>
      </div>

      <div className="float-card float-card--approach">
        <span className="float-card__icon">
          <Icon name="cpu" size={17} />
        </span>
        <span className="float-card__text">
          <strong>Как подбираем</strong>
          <span>под задачи и бюджет</span>
        </span>
      </div>
    </div>
  );
}
