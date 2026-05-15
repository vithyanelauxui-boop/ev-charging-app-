import React, { useState } from 'react'

const TIME_SLOTS = [
  '5:30 – 6:30 PM',
  '6:30 – 7:30 PM',
  '7:30 – 8:30 PM',
  '8:30 – 9:30 PM',
  '9:30 – 10:30 PM',
  '10:30 – 11:30 PM',
]

export default function TimePickerSheet({ visible, currentSlot, onSelect, onClose }) {
  const [selected, setSelected] = useState(currentSlot)

  const handleConfirm = () => {
    onSelect(selected)
    onClose()
  }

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
        <div className="flex justify-center pt-4 pb-1">
          <div className="w-8 h-1 rounded-full bg-[#d9d9d9]" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-3 pb-4">
          <h3
            className="text-[16px] font-semibold text-[#141414]"
            style={{ fontFamily: 'Geist, sans-serif' }}
          >
            Select Time Slot
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-[#f5f5f5] text-[#141414] text-lg"
            style={{ fontFamily: 'Geist, sans-serif', lineHeight: 1 }}
          >
            ×
          </button>
        </div>

        {/* Slots */}
        <div className="px-5 flex flex-col gap-2.5 pb-4">
          {TIME_SLOTS.map((slot) => {
            const isSelected = selected === slot
            return (
              <button
                key={slot}
                onClick={() => setSelected(slot)}
                className="w-full h-[48px] rounded-[12px] flex items-center justify-between px-4 transition-all duration-150 active:scale-[0.98]"
                style={{
                  background: isSelected ? '#ffffff' : '#f5f5f5',
                  border: isSelected ? '2px solid #2563EB' : '1px solid transparent',
                  fontFamily: 'Geist, sans-serif',
                }}
              >
                <span
                  className="text-[15px] font-medium"
                  style={{ color: isSelected ? '#2563EB' : '#141414' }}
                >
                  {slot}
                </span>
                {isSelected && (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            )
          })}
        </div>

        {/* Confirm button */}
        <div className="px-5 pb-8">
          <button
            onClick={handleConfirm}
            className="w-full h-[52px] rounded-[14px] text-white text-[16px] font-semibold active:scale-[0.98] transition-transform"
            style={{
              background: 'linear-gradient(135deg, #0121ff 0%, #0119cc 100%)',
              fontFamily: 'Geist, sans-serif',
              boxShadow: '0 4px 16px rgba(1,33,255,0.3)',
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </>
  )
}
