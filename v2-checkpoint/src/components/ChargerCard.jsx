import React from 'react'
import { STATUS_CONFIG } from '../data/chargers'
import SoonImg from '../../Assets/Available5min_charger.jpg'
import ChargerImg from '../../Assets/charger image.png'
import ScooterIcon from '../../Assets/scooter.svg'
import FlashIcon from '../../Assets/Flash.svg'

const CARD_IMAGE = {
  available: ChargerImg,
  soon: SoonImg,
  occupied: ChargerImg,   // charger image.png for all except soon
}

function DotSep() {
  return <span className="w-1 h-1 rounded-full bg-[#bbb] inline-block mx-0.5 shrink-0" />
}

export default function ChargerCard({ charger, isHighlighted, onTap, cardRef }) {
  const cfg = STATUS_CONFIG[charger.status]
  const cardImage = CARD_IMAGE[charger.status]

  return (
    <div
      ref={cardRef}
      onClick={() => onTap(charger)}
      className="card-tap w-full shrink-0 rounded-[14px] cursor-pointer select-none transition-all duration-150 overflow-hidden"
      style={{
        background: '#fff',
        border: isHighlighted ? '1.5px solid #0121ff' : '1px solid #eee',
        boxShadow: isHighlighted
          ? '0 4px 16px rgba(1,33,255,0.10)'
          : '0 1px 4px rgba(0,0,0,0.05)',
      }}
    >
      {/* Card body — no left bar (Issue 2) */}
      <div className="flex items-center gap-3 px-3 py-3">
        {/* Issue 1: 48×48, contain, 4px padding */}
        <div style={{ width: 44, height: 44, minWidth: 44, minHeight: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={cardImage}
            alt="charger"
            style={{ width: 44, height: 44, objectFit: 'contain', flexShrink: 0 }}
          />
        </div>

        {/* Text column */}
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          {/* Name row + distance top-right (ISSUE 3) */}
          <div className="flex items-start justify-between gap-2">
            <p
              className="text-[14px] font-medium text-[rgba(0,0,0,0.75)] leading-[20px] tracking-[-0.07px] truncate"
              style={{ fontFamily: 'Geist, sans-serif' }}
            >
              {charger.name}
            </p>
            {/* ISSUE 3: distance top-right, small grey text */}
            <p
              className="text-[12px] font-medium text-[#8a8a8a] whitespace-nowrap leading-[20px] shrink-0"
              style={{ fontFamily: 'Geist, sans-serif' }}
            >
              {charger.distance} mins
            </p>
          </div>

          {/* Badges row */}
          <div className="flex items-center gap-0.5 flex-wrap">
            <span
              className="px-1.5 py-[3px] rounded-[7px] text-[12px] font-medium leading-none whitespace-nowrap"
              style={{ background: cfg.badgeBg, color: cfg.badgeText, fontFamily: 'Geist, sans-serif' }}
            >
              {cfg.label}
            </span>
            <DotSep />
            {/* Power with flash + scooter icon */}
            <span
              className="px-1.5 py-[3px] rounded-[7px] text-[12px] font-medium text-[#141414] bg-[#f5f5f5] leading-none whitespace-nowrap inline-flex items-center gap-1"
              style={{ fontFamily: 'Geist, sans-serif' }}
            >
              {charger.id === 1 && <img src={FlashIcon} alt="" className="object-contain" style={{ width: 14, height: 14 }} />}
              <img src={ScooterIcon} alt="" className="w-3.5 h-3.5 object-contain" />
              {charger.power}kW
            </span>
            <DotSep />
            {/* Price */}
            <span
              className="px-1.5 py-[3px] rounded-[7px] bg-[#f5f5f5] leading-none whitespace-nowrap"
              style={{ fontFamily: 'Geist, sans-serif' }}
            >
              <span className="text-[12px] font-medium text-[#141414]">₹{charger.price}</span>
              <span className="text-[11px] font-normal text-[rgba(0,0,0,0.5)]">/kWh</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
