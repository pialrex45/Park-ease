export default function CarIllustration() {
  return (
    <svg viewBox="0 0 360 200" className="w-full h-56 md:h-64" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pinkBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff4da6" />
          <stop offset="1" stopColor="#ff8fc9" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#74c0ff" />
          <stop offset="1" stopColor="#bde0ff" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="180" cy="165" rx="120" ry="12" fill="#000" opacity="0.08" />
      {/* pink lower body */}
      <path d="M40 130c0-18 22-30 50-30h120c20 0 40 12 40 30v10c0 8-6 14-14 14H54c-8 0-14-6-14-14v-10z" fill="url(#pinkBody)" />
      {/* white roof and cabin */}
      <path d="M70 100c10-20 32-35 70-35h35c30 0 54 16 64 35v10H70v-10z" fill="#ffffff" opacity="0.95" />
      {/* windows */}
      <rect x="90" y="78" width="60" height="28" rx="6" fill="url(#glass)" />
      <rect x="155" y="78" width="60" height="28" rx="6" fill="url(#glass)" />
      {/* doors line */}
      <path d="M118 110h48" stroke="#333" strokeWidth="2" opacity="0.2" />
      {/* wheels */}
      <g>
        <circle cx="110" cy="150" r="20" fill="#22313f" />
        <circle cx="110" cy="150" r="9" fill="#fff" />
      </g>
      <g>
        <circle cx="250" cy="150" r="20" fill="#22313f" />
        <circle cx="250" cy="150" r="9" fill="#fff" />
      </g>
      {/* headlight */}
      <rect x="300" y="122" width="12" height="8" rx="4" fill="#fff" opacity="0.9" />
    </svg>
  );
}
