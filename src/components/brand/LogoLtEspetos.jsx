import React from 'react';

export default function LogoLtEspetos({ className = 'h-14 w-auto max-w-[180px]' }) {
  return (
    <img
      src="/lt-espetos-logo.png"
      alt="LT Espetos"
      className={`object-contain shrink-0 ${className}`}
      width="180"
      height="72"
      draggable="false"
    />
  );
}
