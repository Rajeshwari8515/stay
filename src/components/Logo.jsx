import React from 'react';

export default function Logo({ className = "", showText = true, size = 42 }) {
  const displayHeight = size * 4.15;
  return (
    <div className={`twite-stay-logo ${className}`} style={{ display: 'flex', alignItems: 'center' }}>
      <img
        src="/TwiteStay_logo.png"
        alt="Twite Stay Logo"
        style={{
          height: `${displayHeight}px`,
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          transform: 'scale(1.04)',
          transformOrigin: 'left center',
          filter: 'saturate(1.45) contrast(1.55) drop-shadow(0 8px 18px rgba(11,29,50,0.22))'
        }}
      />
    </div>
  );
}
