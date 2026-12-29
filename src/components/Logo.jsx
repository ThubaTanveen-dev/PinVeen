import React from 'react';

export function PinVeenMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="brand-mark">
      <circle cx="32" cy="32" r="32" fill="#e60023" />
      <path d="M29.5 13c-9.4 0-14.5 6.3-14.5 13.6 0 3.6 1.7 7.4 4.4 8.7.5.2.7 0 .8-.5l.5-2c.1-.4 0-.6-.2-.9-1.5-1.7-2.2-3.5-2.2-5.6 0-5.5 4.5-10.1 11.4-10.1 6.3 0 10.1 3.9 10.1 9.2 0 6.9-3.1 12.7-7.7 12.7-2.6 0-4.5-2.1-3.9-4.8.7-3 2.1-6.2 2.1-8.4 0-1.9-1-3.5-3.1-3.5-2.4 0-4.4 2.5-4.4 5.9 0 2.1.7 3.6.7 3.6l-2.8 11.8c-.8 3.4-.1 7.6 0 8 .1.4.5.5.8.2.3-.3 4.3-5.3 5.7-10.2.4-1.4 2.4-9.2 2.4-9.2.5 1 1.9 1.9 3.4 1.9 4.5 0 7.6-4.1 7.6-9.6C50.7 20.6 42 13 29.5 13z" fill="#fff" />
    </svg>
  );
}

export default function Logo({ onClick, compact = false }) {
  return (
    <button className={'logo-btn' + (compact ? ' compact' : '')} onClick={onClick} aria-label="PinVeen home">
      <PinVeenMark size={compact ? 30 : 28} />
      {!compact && <span className="logo-word">PinVeen</span>}
    </button>
  );
}
