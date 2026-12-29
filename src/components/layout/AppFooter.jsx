import React from 'react';

export default function AppFooter({ altoContraste = false }) {
  return (
    <footer
      className={`mt-12 border-t px-4 py-6 text-center text-xs sm:text-sm ${
        altoContraste
          ? 'border-yellow-400 bg-black text-yellow-300'
          : 'border-[#2B2420] bg-[#181412] text-[#E7D9C3]'
      }`}
    >
      <p>
        &copy; {new Date().getFullYear()} <strong>LT Espetos</strong> &mdash;
      </p>
    </footer>
  );
}
