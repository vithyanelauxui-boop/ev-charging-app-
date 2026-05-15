import React, { useRef, useState, useCallback } from 'react'
import { CHARGERS, STATUS_CONFIG } from '../data/chargers'
import FlashIcon from '../../Assets/Flash.svg'

const MAP_BG = 'https://www.figma.com/api/mcp/asset/b731b75c-3552-4390-9fa7-030033831960'

// ISSUE 6: Compact popup with reduced horizontal padding
function PinPopup({ charger }) {
  const cfg = STATUS_CONFIG[charger.status]
  return (
    <div
      className="absolute z-30 bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap"
      style={{ pointerEvents: 'none' }}
    >
      <div
        className="rounded-[10px] shadow-lg"
        style={{
          background: '#fff',
          border: '1px solid #e0e2e5',
          paddingLeft: 10,   // ISSUE 6: reduced from 12px
          paddingRight: 10,  // ISSUE 6: reduced from 12px
          paddingTop: 7,
          paddingBottom: 7,
        }}
      >
        <div
          className="text-[13px] font-semibold text-[#141414]"
          style={{ fontFamily: 'Geist, sans-serif' }}
        >
          {charger.name}
        </div>
        <div
          className="mt-1 text-[11px] font-medium px-1.5 py-0.5 rounded-[6px] inline-block"
          style={{ background: cfg.badgeBg, color: cfg.badgeText, fontFamily: 'Geist, sans-serif' }}
        >
          {cfg.label}
        </div>
      </div>
      {/* Arrow pointing down */}
      <div className="flex justify-center -mt-px">
        <div
          className="w-2 h-2 rotate-45"
          style={{
            background: '#fff',
            borderRight: '1px solid #e0e2e5',
            borderBottom: '1px solid #e0e2e5',
          }}
        />
      </div>
    </div>
  )
}

export default function MapSection({ selectedPin, onPinTap }) {
  const containerRef = useRef(null)
  const [scale, setScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const dragRef = useRef({ active: false, startX: 0, startY: 0 })
  const pinchRef = useRef({ active: false, startDist: 0, startScale: 1 })

  const getTouchDist = (touches) => {
    const dx = touches[0].clientX - touches[1].clientX
    const dy = touches[0].clientY - touches[1].clientY
    return Math.sqrt(dx * dx + dy * dy)
  }

  const clampOffset = useCallback((x, y, s) => {
    const maxX = (s - 1) * 195
    const maxY = (s - 1) * 190
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    }
  }, [])

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      pinchRef.current = { active: true, startDist: getTouchDist(e.touches), startScale: scale }
      dragRef.current.active = false
    } else if (e.touches.length === 1) {
      dragRef.current = {
        active: true,
        startX: e.touches[0].clientX - offset.x,
        startY: e.touches[0].clientY - offset.y,
      }
    }
  }

  const onTouchMove = (e) => {
    e.preventDefault()
    if (e.touches.length === 2 && pinchRef.current.active) {
      const dist = getTouchDist(e.touches)
      const newScale = Math.min(3, Math.max(0.8, (dist / pinchRef.current.startDist) * pinchRef.current.startScale))
      setScale(newScale)
      setOffset(prev => clampOffset(prev.x, prev.y, newScale))
    } else if (e.touches.length === 1 && dragRef.current.active) {
      const clamped = clampOffset(
        e.touches[0].clientX - dragRef.current.startX,
        e.touches[0].clientY - dragRef.current.startY,
        scale
      )
      setOffset(clamped)
    }
  }

  const onTouchEnd = () => {
    dragRef.current.active = false
    pinchRef.current.active = false
  }

  const onMouseDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX - offset.x, startY: e.clientY - offset.y }
    containerRef.current?.classList.add('map-dragging')
  }

  const onMouseMove = (e) => {
    if (!dragRef.current.active) return
    setOffset(clampOffset(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY, scale))
  }

  const onMouseUp = () => {
    dragRef.current.active = false
    containerRef.current?.classList.remove('map-dragging')
  }

  const zoomIn = () => {
    const s = Math.min(3, scale + 0.4)
    setScale(s)
    setOffset(prev => clampOffset(prev.x, prev.y, s))
  }

  const zoomOut = () => {
    const s = Math.max(0.8, scale - 0.4)
    setScale(s)
    setOffset(prev => clampOffset(prev.x, prev.y, s))
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 map-container select-none"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* Transformable map layer */}
      <div
        className="absolute inset-0 origin-center"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
      >
        {/* Map background — ISSUE 4: Figma map asset */}
        <img
          src={MAP_BG}
          alt="Map"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* ISSUE 4: Charger pins — filled colored circle with Flash icon */}
        {CHARGERS.map((charger) => {
          const cfg = STATUS_CONFIG[charger.status]
          const isSelected = selectedPin === charger.id

          // Pin fill color based on status
          const pinFill =
            charger.status === 'available' ? '#16a34a'
            : charger.status === 'soon' ? '#f97316'
            : '#9ca3af'

          return (
            <div
              key={charger.id}
              className="absolute z-10"
              style={{
                left: `${charger.mapX}%`,
                top: `${charger.mapY}%`,
                transform: 'translate(-50%, -50%)',
              }}
              onMouseDown={(e) => { e.stopPropagation(); onPinTap(charger.id) }}
              onTouchStart={(e) => { e.stopPropagation(); onPinTap(charger.id) }}
            >
              {isSelected && <PinPopup charger={charger} />}

              {/* White circle (grey for occupied) + colored Flash icon inside */}
              <div
                className="relative flex items-center justify-center rounded-full transition-all duration-200"
                style={{
                  width: 32,
                  height: 32,
                  background: charger.status === 'occupied' ? '#bcc0c3' : '#ffffff',
                  border: `1.5px solid ${isSelected ? pinFill : '#e0e2e5'}`,
                  boxShadow: isSelected
                    ? `0 0 0 3px ${pinFill}33, 0 4px 12px rgba(0,0,0,0.18)`
                    : '0 2px 8px rgba(0,0,0,0.14)',
                  cursor: 'pointer',
                }}
              >
                <img
                  src={FlashIcon}
                  alt="charger"
                  className="object-contain"
                  style={{
                    width: 16,
                    height: 16,
                    filter: charger.status === 'occupied'
                      ? 'saturate(0%) brightness(75%)'
                      : charger.status === 'soon'
                        ? 'hue-rotate(-15deg) saturate(100%) brightness(88%)'
                        : 'hue-rotate(102deg) saturate(80%) brightness(62%)',
                  }}
                  draggable={false}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Top gradient overlay */}
      <div
        className="absolute top-0 left-0 right-0 h-[80px] pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, #e5e5e6cc 0%, transparent 100%)' }}
      />

      {/* Zoom controls */}
      <div className="absolute right-3 bottom-24 flex flex-col gap-1.5 z-20">
        <button
          onClick={zoomIn}
          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md border border-[#e0e2e5] text-[#141414] text-xl font-light active:scale-95 transition-transform"
          style={{ fontFamily: 'Geist, sans-serif', lineHeight: 1 }}
        >
          +
        </button>
        <button
          onClick={zoomOut}
          className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md border border-[#e0e2e5] text-[#141414] text-xl font-light active:scale-95 transition-transform"
          style={{ fontFamily: 'Geist, sans-serif', lineHeight: 1 }}
        >
          −
        </button>
      </div>
    </div>
  )
}
