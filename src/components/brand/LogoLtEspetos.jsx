import React from 'react';

export default function LogoLtEspetos({ altoContraste }) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        fill={altoContraste ? '#FACC15' : '#9A1C1C'}
        stroke={altoContraste ? '#FFFFFF' : '#C26D1F'}
        strokeWidth="2"
      />
      {/* Espeto diagonal */}
      <line
        x1="11"
        y1="37"
        x2="37"
        y2="11"
        stroke={altoContraste ? '#000000' : '#FAF6EE'}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Cubos de carne no espeto */}
      <rect
        x="16"
        y="22"
        width="7"
        height="7"
        rx="1.5"
        transform="rotate(-45 16 22)"
        fill={altoContraste ? '#000000' : '#C26D1F'}
      />
      <rect
        x="23"
        y="15"
        width="7"
        height="7"
        rx="1.5"
        transform="rotate(-45 23 15)"
        fill={altoContraste ? '#000000' : '#FAF6EE'}
      />
      {/* Brasa estilizada na base */}
      <path
        d="M15 38C18 35 22 35 24 38C26 35 30 35 33 38"
        stroke={altoContraste ? '#000000' : '#F59E0B'}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
