import React from 'react';

/**
 * Minimalist geometric brand mark matching the navbar emblem in the reference.
 */
export function BrandMark({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.2 3.5H15.8C16.68 3.5 17.4 4.22 17.4 5.1V19.6C17.4 20.22 16.68 20.56 16.2 20.17L12.38 17.05C12.16 16.87 11.84 16.87 11.62 17.05L7.8 20.17C7.32 20.56 6.6 20.22 6.6 19.6V5.1C6.6 4.22 7.32 3.5 8.2 3.5Z"
        fill="currentColor"
      />
      <path
        d="M9.7 7.6H14.3V12.8L12 10.95L9.7 12.8V7.6Z"
        fill="#0A0D0B"
      />
    </svg>
  );
}
