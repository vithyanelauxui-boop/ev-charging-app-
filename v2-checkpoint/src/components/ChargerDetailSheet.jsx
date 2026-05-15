import React, { useEffect } from 'react'
import { STATUS_CONFIG } from '../data/chargers'
import SoonImg from '../../Assets/Available5min_charger.jpg'
import ChargerImg from '../../Assets/charger image.png'

const SHEET_IMAGE = {
  available: ChargerImg,
  soon: SoonImg,
  occupied: ChargerImg,
}

export default function ChargerDetailSheet({ charger, onClose }) {
  const visible = !!charger
  const cfg = charger ? STATUS_CONFIG[charger.status] : null

  // Prevent body scroll when sheet open
  useEffect(() => {
    if (visible) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [visible])

  return (
    <>
      {/* Backdrop */}
      <div
        className="absolute inset-0 z-40 transition-opacity duration-300"
        style={{
          background: 'rgba(0,0,0,0.4)',
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? 'auto' : 'none',
        }}
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className="absolute left-0 right-0 bottom-0 z-50 rounded-t-[28px] bg-white shadow-xl"
        style={{
          transform: visible ? 'translateY(0)' : 'translateY(100%)',
          transition: 'transform 320ms cubic-bezier(0.32,0.72,0,1)',
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-8 h-1 rounded-full bg-[#d9d9d9]" />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-[#f5f5f5] text-[#141414] text-lg leading-none"
          style={{ fontFamily: 'Geist, sans-serif' }}
        >
          ×
        </button>

        {charger && (
          <div className="px-5 pb-8 pt-2">
            {/* Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                <img src={SHEET_IMAGE[charger.status]} alt="charger" className="w-full h-full object-contain" />
              </div>
              <div>
                <h2
                  className="text-[18px] font-semibold text-[#141414] leading-[24px] tracking-[-0.09px]"
                  style={{ fontFamily: 'Geist, sans-serif' }}
                >
                  {charger.name}
                </h2>
                <span
                  className="mt-1 inline-block px-2 py-0.5 rounded-[8px] text-[13px] font-medium"
                  style={{ background: cfg.badgeBg, color: cfg.badgeText, fontFamily: 'Geist, sans-serif' }}
                >
                  {cfg.label}
                </span>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-[#f9f9f9] rounded-[12px] p-3 flex flex-col gap-1">
                <span className="text-[11px] text-[rgba(0,0,0,0.45)] font-medium uppercase tracking-wide" style={{ fontFamily: 'Geist, sans-serif' }}>Power</span>
                <span className="text-[18px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{charger.power}<span className="text-[13px] font-normal text-[rgba(0,0,0,0.5)] ml-0.5">kW</span></span>
              </div>
              <div className="bg-[#f9f9f9] rounded-[12px] p-3 flex flex-col gap-1">
                <span className="text-[11px] text-[rgba(0,0,0,0.45)] font-medium uppercase tracking-wide" style={{ fontFamily: 'Geist, sans-serif' }}>Price</span>
                <span className="text-[18px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>₹{charger.price}<span className="text-[11px] font-normal text-[rgba(0,0,0,0.5)] ml-0.5">/kWh</span></span>
              </div>
              <div className="bg-[#f9f9f9] rounded-[12px] p-3 flex flex-col gap-1">
                <span className="text-[11px] text-[rgba(0,0,0,0.45)] font-medium uppercase tracking-wide" style={{ fontFamily: 'Geist, sans-serif' }}>Distance</span>
                <span className="text-[18px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{charger.distance}<span className="text-[13px] font-normal text-[rgba(0,0,0,0.5)] ml-0.5">min</span></span>
              </div>
            </div>

            {/* Book Now button */}
            <button
              className="w-full h-[52px] rounded-[14px] flex items-center justify-center text-[16px] font-semibold text-white active:scale-[0.98] transition-transform"
              style={{
                background: charger.status === 'occupied' ? '#9ca3af' : 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                fontFamily: 'Geist, sans-serif',
                boxShadow: charger.status === 'occupied' ? 'none' : '0 4px 16px rgba(22,163,74,0.35)',
              }}
              disabled={charger.status === 'occupied'}
            >
              {charger.status === 'occupied' ? 'Not Available' : 'Book Now'}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
