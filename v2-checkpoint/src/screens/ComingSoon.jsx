import React from 'react'

export default function ComingSoon({ title }) {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-white gap-4 fade-in">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2"
        style={{ background: '#f5f5f5' }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8a8a8a" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      </div>
      <h2
        className="text-[20px] font-semibold text-[#141414]"
        style={{ fontFamily: 'Geist, sans-serif' }}
      >
        {title}
      </h2>
      <p
        className="text-[14px] text-[rgba(0,0,0,0.45)] text-center px-8"
        style={{ fontFamily: 'Geist, sans-serif' }}
      >
        This section is coming soon. Stay tuned!
      </p>
    </div>
  )
}
