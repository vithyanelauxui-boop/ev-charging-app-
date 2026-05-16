import React from 'react'
import FlashIcon from '../../Assets/Flash.svg'

export default function PrimaryButton({ label, onClick, disabled, showIcon = false, className = '' }) {
  if (disabled) {
    return (
      <button
        disabled
        className={`w-full rounded-[14px] flex items-center justify-center text-[14px] font-semibold text-white ${className}`}
        style={{ background: '#9ca3af', fontFamily: 'Geist, sans-serif', padding: '12px' }}
      >
        {label}
      </button>
    )
  }

  return (
    <button
      className={`w-full active:scale-[0.98] transition-transform ${className}`}
      style={{ background: 'rgba(113,174,255,0.41)', borderRadius: 10, padding: 2 }}
      onClick={onClick}
    >
      <div
        className="relative w-full flex items-center justify-center gap-1.5 overflow-hidden"
        style={{
          background: '#0121ff',
          borderRadius: 10,
          paddingTop: 10,
          paddingBottom: 10,
          paddingLeft: 12,
          paddingRight: 12,
          boxShadow:
            'inset 0.292px 0.292px 0px rgba(255,255,255,0.05), inset 0px -1.167px 1.167px -0.292px #4b98ff, inset 0px 1.167px 1.167px rgba(255,255,255,0.25)',
        }}
      >
        {showIcon && (
          <img
            src={FlashIcon}
            alt=""
            style={{ width: 16, height: 16, objectFit: 'contain', filter: 'brightness(0) invert(1)', flexShrink: 0 }}
          />
        )}
        <span className="text-[14px] font-semibold text-white" style={{ fontFamily: 'Geist, sans-serif' }}>
          {label}
        </span>
      </div>
    </button>
  )
}
