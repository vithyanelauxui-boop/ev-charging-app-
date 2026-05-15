import React, { useState } from 'react'
import ChargerImg from '../../Assets/charger image.png'
import ScooterIcon from '../../Assets/scooter.svg'
import FlashIcon from '../../Assets/Flash.svg'
import EditIcon from '../../Assets/edit.svg'

const TIME_SLOTS = [
  '5:00-6:00 PM',
  '5:30-6:30 PM',
  '6:00-7:00 PM',
  '6:30-7:30 PM',
  '7:00-8:00 PM',
]

const DATE_OPTIONS = [
  'Apr 15', 'Apr 16', 'Apr 17', 'Apr 18', 'Apr 19', 'Apr 20', 'Apr 21',
]

function DotSep() {
  return <span className="w-1 h-1 rounded-full bg-[#bbb] inline-block mx-0.5 shrink-0" />
}

function Toast({ message, visible }) {
  return (
    <div
      className="absolute top-14 left-4 right-4 z-[100] flex justify-center transition-all duration-300"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-12px)',
        pointerEvents: 'none',
      }}
    >
      <div
        className="px-5 py-3 rounded-[12px] text-white text-[14px] font-semibold"
        style={{ background: '#16a34a', fontFamily: 'Geist, sans-serif', boxShadow: '0 4px 16px rgba(0,0,0,0.18)' }}
      >
        {message}
      </div>
    </div>
  )
}

function BottomSheet({ visible, onClose, title, children }) {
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
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-8 h-1 rounded-full bg-[#d9d9d9]" />
        </div>
        {title && (
          <p className="text-[16px] font-semibold text-[#141414] px-5 pb-4" style={{ fontFamily: 'Geist, sans-serif' }}>
            {title}
          </p>
        )}
        {children}
      </div>
    </>
  )
}

export default function BookingsScreen({ onBack }) {
  const [date, setDate] = useState('Apr 17')
  const [timeSlot, setTimeSlot] = useState('5:30-6:30 PM')
  const [showDatePicker, setShowDatePicker] = useState(false)
  const [showTimePicker, setShowTimePicker] = useState(false)
  const [toast, setToast] = useState({ visible: false, message: '' })
  const [tempDate, setTempDate] = useState('Apr 17')
  const [tempSlot, setTempSlot] = useState('5:30-6:30 PM')

  const showToast = (msg) => {
    setToast({ visible: true, message: msg })
    setTimeout(() => setToast({ visible: false, message: '' }), 2000)
  }

  return (
    // Outer wrapper: relative, NOT scrollable — bottom sheets anchor here
    <div className="relative w-full h-full bg-white overflow-hidden">

      <Toast message={toast.message} visible={toast.visible} />

      {/* Scrollable content area */}
      <div className="absolute inset-0 overflow-y-auto hide-scrollbar">

        {/* Status bar */}
        <div className="flex items-center justify-between px-6 h-[44px] pointer-events-none">
          <span className="text-[17px] text-[#141414]" style={{ fontFamily: "'SF Pro Display', Geist, sans-serif", fontWeight: 590 }}>9:41</span>
          <div className="flex items-center gap-1.5">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="#141414"><rect x="0" y="6" width="3" height="6" rx="1"/><rect x="5" y="4" width="3" height="8" rx="1"/><rect x="10" y="2" width="3" height="10" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#141414" strokeWidth="1.5"><path d="M1 4.5C3.8 1.5 12.2 1.5 15 4.5"/><path d="M3.5 7C5.3 5 10.7 5 12.5 7"/><path d="M6 9.5C6.9 8.5 9.1 8.5 10 9.5"/><circle cx="8" cy="11.5" r="0.8" fill="#141414" stroke="none"/></svg>
            <svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="#141414" strokeOpacity="0.35"/><rect x="2" y="2" width="16" height="9" rx="2" fill="#141414"/><path d="M23.5 4.5v4a2 2 0 000-4z" fill="#141414" fillOpacity="0.4"/></svg>
          </div>
        </div>

        {/* Header */}
        <div className="flex items-center gap-3 px-4 pt-4 pb-2">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center active:scale-95 transition-transform shrink-0">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#141414" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M5 12l7 7M5 12l7-7"/>
            </svg>
          </button>
          <p className="text-[24px] font-medium text-[#141414] tracking-[-0.12px] leading-[24px]" style={{ fontFamily: 'Geist, sans-serif' }}>
            Slot Booking
          </p>
        </div>

        {/* Main content */}
        <div className="flex flex-col gap-8 px-4 pt-2 pb-10">

          {/* Error banner */}
          <div
            className="flex items-center gap-5 px-5 py-3 rounded-[8px]"
            style={{ background: '#fee6ea', border: '1px solid #660014' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="rgba(102,0,20,0.9)" strokeWidth="1.5" fill="rgba(102,0,20,0.12)" strokeLinejoin="round"/>
              <line x1="12" y1="9" x2="12" y2="13" stroke="rgba(102,0,20,0.9)" strokeWidth="1.8" strokeLinecap="round"/>
              <circle cx="12" cy="17" r="1" fill="rgba(102,0,20,0.9)"/>
            </svg>
            <div className="flex flex-col gap-1">
              <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(102,0,20,0.65)', fontFamily: 'Geist, sans-serif' }}>
                This Slot was just taken
              </p>
              <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(102,0,20,0.65)', fontFamily: 'Geist, sans-serif' }}>
                Someone booked while you're reviewing
              </p>
            </div>
          </div>

          {/* Book this Instead */}
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-[16px] font-medium text-[#141414] tracking-[-0.08px] leading-[24px]" style={{ fontFamily: 'Geist, sans-serif' }}>
                Book this Instead
              </p>
              <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>
                It has the same time slot
              </p>
            </div>

            {/* Blue outer card */}
            <div className="rounded-[8px] p-2 flex flex-col gap-[18px] items-center" style={{ background: '#ecf2ff' }}>

              {/* Charger inner card */}
              <div className="bg-white rounded-[8px] p-2 w-full flex gap-3 items-center">
                <div style={{ width: 44, height: 44, minWidth: 44, minHeight: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={ChargerImg} alt="charger" style={{ width: 44, height: 44, objectFit: 'contain' }} />
                </div>
                <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                  <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>
                    Block C – Slot 3
                  </p>
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="h-[24px] inline-flex items-center px-[8px] rounded-[4px] text-[12px] font-medium leading-none" style={{ background: '#d9f8da', color: '#013f17', fontFamily: 'Geist, sans-serif' }}>
                      Available
                    </span>
                    <DotSep />
                    <span className="h-[24px] inline-flex items-center gap-1 text-[12px] font-medium text-[#141414] leading-none" style={{ fontFamily: 'Geist, sans-serif' }}>
                      <img src={ScooterIcon} alt="" style={{ width: 14, height: 14, objectFit: 'contain' }} />
                      3kW
                    </span>
                    <DotSep />
                    <span className="h-[24px] inline-flex items-center leading-none" style={{ fontFamily: 'Geist, sans-serif' }}>
                      <span className="text-[12px] font-medium text-[#141414]">₹10</span>
                      <span className="text-[11px] font-normal" style={{ color: 'rgba(0,0,0,0.5)' }}>/kWh</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Booking details + actions */}
              <div className="flex flex-col gap-2 items-center w-full">

                {/* Details white card */}
                <div className="bg-white rounded-[8px] p-2 w-full flex flex-col gap-3">
                  {/* Date row */}
                  <button
                    className="flex items-center justify-between py-0.5 w-full active:opacity-70"
                    onClick={() => { setTempDate(date); setShowDatePicker(true) }}
                  >
                    <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>Date</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>{date}</p>
                      <img src={EditIcon} alt="edit" style={{ width: 20, height: 20, objectFit: 'contain', opacity: 0.6 }} />
                    </div>
                  </button>

                  <div className="w-full" style={{ height: 1, background: '#f0f0f0' }} />

                  {/* Your Slot row */}
                  <button
                    className="flex items-center justify-between py-0.5 w-full active:opacity-70"
                    onClick={() => { setTempSlot(timeSlot); setShowTimePicker(true) }}
                  >
                    <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>Your Slot</p>
                    <div className="flex items-center gap-2">
                      <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>{timeSlot}</p>
                      <img src={EditIcon} alt="edit" style={{ width: 20, height: 20, objectFit: 'contain', opacity: 0.6 }} />
                    </div>
                  </button>

                  <div className="w-full" style={{ height: 1, background: '#f0f0f0' }} />

                  {/* Duration row */}
                  <div className="flex items-center justify-between py-0.5">
                    <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>Duration</p>
                    <p className="text-[14px] font-medium tracking-[-0.07px] leading-[20px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>1 hr</p>
                  </div>
                </div>

                {/* Booking limit indicator */}
                <div className="flex items-center gap-2 w-full px-2 py-1">
                  <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #c0c0c0)' }} />
                  <p className="text-[12px] font-medium whitespace-nowrap" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>
                    • 2 more bookings left this week •
                  </p>
                  <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #c0c0c0)' }} />
                </div>

                {/* Book Slot button — Figma exact style */}
                <button
                  className="w-full active:scale-[0.98] transition-transform"
                  style={{
                    background: 'rgba(113,174,255,0.41)',
                    borderRadius: 10,
                    padding: 2,
                  }}
                  onClick={() => showToast('Slot booked successfully!')}
                >
                  <div
                    className="relative w-full flex items-center justify-center gap-1 overflow-hidden"
                    style={{
                      background: '#0121ff',
                      borderRadius: 10,
                      paddingTop: 10,
                      paddingBottom: 10,
                      paddingLeft: 12,
                      paddingRight: 12,
                      boxShadow: 'inset 0.292px 0.292px 0px rgba(255,255,255,0.05), inset 0px -1.167px 1.167px -0.292px #4b98ff, inset 0px 1.167px 1.167px rgba(255,255,255,0.25)',
                    }}
                  >
                    <img src={FlashIcon} alt="" style={{ width: 16, height: 16, objectFit: 'contain', filter: 'brightness(0) invert(1)', flexShrink: 0 }} />
                    <span className="text-[14px] font-semibold text-white" style={{ fontFamily: 'Geist, sans-serif' }}>
                      Book Slot
                    </span>
                  </div>
                </button>

              </div>
            </div>
          </div>

          {/* Waitlist section */}
          <div className="flex flex-col gap-3">
            <p className="text-[16px] font-medium text-[#141414] tracking-[-0.08px] leading-[24px]" style={{ fontFamily: 'Geist, sans-serif' }}>
              Join waitlist for your original slot
            </p>

            <div className="relative flex flex-col">
              {/* Orange top card */}
              <div
                className="relative z-[2] rounded-t-[8px] px-2 pt-2 pb-4 flex flex-col gap-3"
                style={{ background: '#fbf3ed', borderTop: '1px solid #88573d', borderLeft: '1px solid #88573d', borderRight: '1px solid #88573d' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-0.5">
                      <p className="text-[12px] font-normal tracking-[-0.06px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>Original Slot</p>
                      <p className="text-[14px] font-medium tracking-[-0.07px]" style={{ color: 'rgba(0,0,0,0.65)', fontFamily: 'Geist, sans-serif' }}>7:00 PM – 8:00 PM</p>
                    </div>
                    <div className="px-2 py-1 rounded-[8px] inline-flex self-start" style={{ background: '#fff', border: '1px solid #ededed' }}>
                      <p className="text-[12px] font-medium tracking-[-0.06px]" style={{ color: '#9e6c29', fontFamily: 'Geist, sans-serif' }}>2 people ahead</p>
                    </div>
                  </div>

                  <button
                    className="flex items-center gap-0.5 active:scale-95 transition-transform mt-1"
                    onClick={() => showToast("You've joined the waitlist!")}
                  >
                    <p className="text-[14px] font-medium" style={{ color: '#0121ff', fontFamily: 'Geist, sans-serif' }}>Join Waitlist</p>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 4l4 4-4 4" stroke="#0121ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Brown gradient strip */}
              <div
                className="relative z-[1] rounded-b-[16px] px-3 pt-4 pb-3 flex items-center"
                style={{ background: 'linear-gradient(to right, #b78468, #87563b)', marginTop: -8 }}
              >
                <p className="text-[11px] font-medium text-white tracking-[-0.04px] leading-[16px] whitespace-nowrap" style={{ fontFamily: 'Geist, sans-serif' }}>
                  Auto notified instantly if a slot opens, you've 5mins to confirm
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>{/* end scrollable */}

      {/* Date Picker Sheet — anchored to outer wrapper, not scroll content */}
      <BottomSheet visible={showDatePicker} onClose={() => setShowDatePicker(false)} title="Select Date">
        <div className="px-5 pb-6 flex flex-col gap-1">
          {DATE_OPTIONS.map(d => (
            <button
              key={d}
              onClick={() => setTempDate(d)}
              className="flex items-center justify-between py-3 px-4 rounded-[12px] transition-colors"
              style={{
                background: tempDate === d ? '#ffffff' : '#f5f5f5',
                border: `1.5px solid ${tempDate === d ? '#2563EB' : 'transparent'}`,
              }}
            >
              <span
                className="text-[16px] font-medium"
                style={{ color: tempDate === d ? '#2563EB' : '#141414', fontFamily: 'Geist, sans-serif' }}
              >{d}</span>
              {tempDate === d && (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10l5 5 7-7" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          ))}
          <button
            className="mt-3 w-full h-[52px] rounded-[14px] text-white text-[16px] font-semibold active:scale-[0.98] transition-transform"
            style={{ background: '#2563EB', fontFamily: 'Geist, sans-serif', boxShadow: '0 4px 16px rgba(37,99,235,0.30)' }}
            onClick={() => { setDate(tempDate); setShowDatePicker(false) }}
          >
            Confirm
          </button>
        </div>
      </BottomSheet>

      {/* Time Slot Picker Sheet — anchored to outer wrapper */}
      <BottomSheet visible={showTimePicker} onClose={() => setShowTimePicker(false)} title="Select Time Slot">
        <div className="px-5 pb-6 flex flex-col gap-1">
          {TIME_SLOTS.map(slot => (
            <button
              key={slot}
              onClick={() => setTempSlot(slot)}
              className="flex items-center justify-between py-3 px-4 rounded-[12px] transition-colors"
              style={{
                background: tempSlot === slot ? '#ffffff' : '#f5f5f5',
                border: `1.5px solid ${tempSlot === slot ? '#2563EB' : 'transparent'}`,
              }}
            >
              <span
                className="text-[16px] font-medium"
                style={{ color: tempSlot === slot ? '#2563EB' : '#141414', fontFamily: 'Geist, sans-serif' }}
              >{slot}</span>
              {tempSlot === slot && (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10l5 5 7-7" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          ))}
          <button
            className="mt-3 w-full h-[52px] rounded-[14px] text-white text-[16px] font-semibold active:scale-[0.98] transition-transform"
            style={{ background: '#2563EB', fontFamily: 'Geist, sans-serif', boxShadow: '0 4px 16px rgba(37,99,235,0.30)' }}
            onClick={() => { setTimeSlot(tempSlot); setShowTimePicker(false) }}
          >
            Confirm
          </button>
        </div>
      </BottomSheet>

    </div>
  )
}
