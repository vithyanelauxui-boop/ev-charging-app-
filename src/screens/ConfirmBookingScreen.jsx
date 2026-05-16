import React, { useState, useEffect } from 'react'
import PrimaryButton from '../components/PrimaryButton'

/* ── Asset imports ── */
import ArrowLeft    from '../../Assets/Arrow_Left.svg'
import ArrowRight   from '../../Assets/Arrow_Right.svg'
import FlashIcon    from '../../Assets/Flash.svg'
import StarsIcon    from '../../Assets/stars.svg'
import StreakIcon   from '../../Assets/Streak.jpg'
import WarningIcon  from '../../Assets/Warning_Icon.svg'
import EndEarlyImg from '../../Assets/End_Early.jpg'

const BG = '#eeedf5'

/* ─── Bottom Sheet ───────────────────────────────────────────────── */
function BottomSheet({ visible, onClose, title, children }) {
  return (
    <>
      <div
        className="absolute inset-0 z-40 transition-opacity duration-300"
        style={{ background: 'rgba(0,0,0,0.4)', opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
        onClick={onClose}
      />
      <div
        className="absolute left-0 right-0 bottom-0 z-50 rounded-t-[28px] bg-white shadow-xl"
        style={{ transform: visible ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 320ms cubic-bezier(0.32,0.72,0,1)' }}
      >
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-8 h-1 rounded-full bg-[#d9d9d9]" />
        </div>
        <div className="flex items-center justify-between px-5 pb-3">
          <p className="text-[16px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{title}</p>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-[#f5f5f5] text-[#141414] text-lg" style={{ lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </>
  )
}

/* ─── Success Overlay ────────────────────────────────────────────── */
function SuccessOverlay({ visible, onViewBooking, onBackToHome }) {
  const [timeLeft, setTimeLeft] = useState(600)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!visible) { setAnimate(false); return }
    setTimeLeft(600)
    const t0 = setTimeout(() => setAnimate(true), 60)
    const timer = setInterval(() => {
      setTimeLeft(s => { if (s <= 0) { clearInterval(timer); return 0 } return s - 1 })
    }, 1000)
    return () => { clearTimeout(t0); clearInterval(timer) }
  }, [visible])

  const mins = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const secs = String(timeLeft % 60).padStart(2, '0')

  return (
    <div className="absolute inset-0 z-[200] bg-white flex flex-col"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none', transition: 'opacity 400ms' }}>
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-5">
        <div style={{ width: 88, height: 88, transform: animate ? 'scale(1)' : 'scale(0)', transition: 'transform 450ms cubic-bezier(0.34,1.56,0.64,1)' }}>
          <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
            <circle cx="44" cy="44" r="42" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
            <path d="M26 44l13 13 23-26" stroke="#16a34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
              style={{ strokeDasharray: 70, strokeDashoffset: animate ? 0 : 70, transition: 'stroke-dashoffset 550ms ease 350ms' }} />
          </svg>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-center">
          <h2 className="text-[26px] font-bold text-[#141414] tracking-[-0.13px]" style={{ fontFamily: 'Geist, sans-serif' }}>Booking Confirmed!</h2>
          <p className="text-[16px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>Block B – Slot 2</p>
          <p className="text-[14px]" style={{ color: 'rgba(0,0,0,0.5)', fontFamily: 'Geist, sans-serif' }}>5:30 PM – 6:30 PM · Today</p>
        </div>
        <p className="text-[14px] text-center" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'Geist, sans-serif' }}>Head to the charger within 10 minutes</p>
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-[12px]" style={{ color: 'rgba(0,0,0,0.35)', fontFamily: 'Geist, sans-serif' }}>Time remaining</p>
          <div className="px-7 py-3 rounded-[16px]" style={{ background: '#f0fdf4', border: '1.5px solid #86efac' }}>
            <span className="text-[36px] font-bold text-[#16a34a]" style={{ fontFamily: 'Geist, sans-serif', fontVariantNumeric: 'tabular-nums' }}>{mins}:{secs}</span>
          </div>
        </div>
      </div>
      <div className="px-4 pb-10 flex flex-col gap-3">
        <button className="w-full h-[52px] rounded-[14px] flex items-center justify-center text-[16px] font-semibold text-white active:scale-[0.98] transition-transform"
          style={{ background: '#0121ff', fontFamily: 'Geist, sans-serif', boxShadow: '0 4px 16px rgba(1,33,255,0.28)' }} onClick={onViewBooking}>
          View Booking
        </button>
        <button className="w-full h-[52px] rounded-[14px] flex items-center justify-center text-[16px] font-semibold text-[#141414] active:scale-[0.98] transition-transform"
          style={{ border: '1.5px solid #e5e5e5', fontFamily: 'Geist, sans-serif' }} onClick={onBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  )
}

/* ─── Main Screen ────────────────────────────────────────────────── */
export default function ConfirmBookingScreen({ onBack, onViewBooking, onBackToHome }) {
  const [showStreakSheet, setShowStreakSheet]   = useState(false)
  const [showRewardsSheet, setShowRewardsSheet] = useState(false)
  const [paying, setPaying]                     = useState(false)
  const [confirmed, setConfirmed]               = useState(false)

  const handlePay = () => {
    setPaying(true)
    setTimeout(() => { setPaying(false); setConfirmed(true) }, 1500)
  }

  return (
    <div className="relative w-full h-full overflow-hidden" style={{ background: BG }}>

      <SuccessOverlay visible={confirmed} onViewBooking={onViewBooking} onBackToHome={onBackToHome} />

      {/* Scrollable content */}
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

        {/* ── Header ── */}
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.5rem', padding: '1rem' }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ width: '1.5rem', height: '1.5rem', cursor: 'pointer', flexShrink: 0 }}>
              <path d="M20.25 12H3.75M10.5 18.75L3.75 12L10.5 5.25" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: '1.0625rem', fontWeight: 600, color: '#141414', lineHeight: '1.5rem', letterSpacing: '-0.003rem' }}>
            Confirm Booking
          </p>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-4 px-4 pb-[88px]">

          {/* ── 1. Ticket Card ── */}
          <div className="bg-white rounded-[20px]" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}>
            <div className="px-5 pt-5 pb-5">
              <div className="flex flex-col items-center mb-4">
                <span className="text-[20px] font-bold tracking-[-0.1px]" style={{ color: '#3b3bdb', fontFamily: 'Geist, sans-serif' }}>Veer</span>
                <span className="text-[13px] mt-0.5" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'Geist, sans-serif' }}>Block B – Slot 2</span>
              </div>
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-0.5">
                  <p className="text-[12px]" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'Geist, sans-serif' }}>Date & Time</p>
                  <p className="text-[18px] font-bold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>5:30 PM-6:30 PM</p>
                  <p className="text-[13px]" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'Geist, sans-serif' }}>Today</p>
                </div>
                <div className="flex flex-col gap-0.5 items-end">
                  <p className="text-[12px]" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'Geist, sans-serif' }}>Duration</p>
                  <p className="text-[18px] font-bold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>1 Hour</p>
                </div>
              </div>
            </div>

            {/* Ticket perforation */}
            <div className="relative flex items-center">
              <div className="absolute -left-3.5 w-7 h-7 rounded-full z-10" style={{ background: BG }} />
              <div className="absolute -right-3.5 w-7 h-7 rounded-full z-10" style={{ background: BG }} />
              <div className="w-full mx-4" style={{ borderTop: '1.5px dashed #d8d8e8' }} />
            </div>

            <div className="px-5 pt-5 pb-5">
              <p className="text-[15px] font-bold text-[#141414] mb-4" style={{ fontFamily: 'Geist, sans-serif' }}>Pricing Details</p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Rate', value: '₹15/kWh' },
                  { label: 'Charging Fee ( 1 hour )', value: '₹150' },
                  { label: 'Platform Fee', value: '₹10' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between">
                    <span className="text-[14px]" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'Geist, sans-serif' }}>{label}</span>
                    <span className="text-[14px] font-semibold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{value}</span>
                  </div>
                ))}
              </div>
              <div className="h-px my-4" style={{ background: '#eeeeee' }} />
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-bold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>Total Amount</span>
                <span className="text-[20px] font-bold" style={{ color: '#3b3bdb', fontFamily: 'Geist, sans-serif' }}>₹160</span>
              </div>
            </div>
          </div>

          {/* ── FIX 1: Timer Warning Banner ── */}
          {/* Exact CSS: padding 0.25rem 0.5rem, gap 0.25rem, border-radius 1.25rem, fit-content, centered */}
          <div className="flex justify-center">
            <div
              style={{
                display: 'flex',
                padding: '0.25rem 0.5rem',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '0.25rem',
                borderRadius: '1.25rem',
                background: 'linear-gradient(90deg, rgba(206,208,251,0.60) 0%, rgba(206,208,251,0.60) 100%), #FFF',
                width: 'fit-content',
              }}
            >
              <img
                src={StarsIcon}
                alt=""
                style={{
                  width: 16,
                  height: 16,
                  objectFit: 'contain',
                  flexShrink: 0,
                  filter: 'brightness(0) saturate(100%) invert(18%) sepia(90%) saturate(1500%) hue-rotate(225deg)',
                }}
              />
              <p
                className="text-[12px] font-medium whitespace-nowrap"
                style={{ color: '#3730a3', fontFamily: 'Geist, sans-serif' }}
              >
                Start charging within 10 mins or slot will be released
              </p>
            </div>
          </div>

          {/* ── STREAK CARD ── */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            height: '6.3125rem',
            borderRadius: '0.5rem',
            background: '#FCF6EC',
            padding: '0.75rem',
            alignItems: 'flex-start',
            gap: '0.75rem',
            overflow: 'hidden',
            boxSizing: 'border-box',
          }}>

            {/* TOP ROW */}
            <div style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'flex-start',
              width: '100%',
              gap: '0.75rem',
            }}>
              {/* Left — streak icon */}
              <img
                src={StreakIcon}
                alt="streak"
                style={{ width: 32, height: 32, objectFit: 'contain', background: 'transparent', flexShrink: 0, marginTop: 2 }}
              />

              {/* Middle — text */}
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 4 }}>
                <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: 14, fontWeight: 700, color: '#141414' }}>
                  You've lost 1 of 3 Streaks!
                </p>
                <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: 12, fontWeight: 400, color: '#6B7280' }}>
                  2 more no-show results in 1 week suspension
                </p>
              </div>

              {/* Right — arrow */}
              <button
                onClick={() => setShowStreakSheet(true)}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', flexShrink: 0, alignSelf: 'flex-start', marginTop: 2, display: 'flex' }}
              >
                <img src={ArrowRight} alt="more" style={{ width: 16, height: 16, objectFit: 'contain', background: 'transparent' }} />
              </button>
            </div>

            {/* WARNING PILL — tooltip style, left-aligned with text column */}
            <div style={{ position: 'relative', marginBottom: '0.75rem', width: '100%' }}>
              {/* Tooltip arrow — absolute, sits above pill */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16" height="7"
                viewBox="0 0 16 7"
                fill="none"
                style={{ position: 'absolute', top: -7, left: '3.875rem', display: 'block' }}
              >
                <g clipPath="url(#clip0_389_817)">
                  <path
                    d="M0 7.5V6.5C1.2889 6.5 2.55608 5.85667 3.51074 4.65527L5.99219 1.53125C6.52288 0.86341 7.24654 0.500001 8 0.5C8.75346 0.5 9.47711 0.863409 10.0078 1.53125L12.4893 4.65527C13.4439 5.85667 14.7111 6.5 16 6.5V7.5L0 7.5Z"
                    fill="white" stroke="#EFCB91"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_389_817">
                    <rect width="16" height="7" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              {/* Pill */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: '0.75rem',
                border: '1px solid #F1D4A5',
                background: '#FFFFFF',
                width: '100%',
              }}>
                <img src={WarningIcon} alt="" style={{ width: 13, height: 13, objectFit: 'contain', background: 'transparent', flexShrink: 0 }} />
                <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: 11, color: '#92400E', whiteSpace: 'nowrap' }}>
                  Missing a slot will incur a penalty and cooldown period
                </p>
              </div>
            </div>

          </div>

          {/* ── End Early Card ── */}
          <button
            onClick={() => setShowRewardsSheet(true)}
            className="w-full active:opacity-80 transition-opacity"
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '100%',
              minHeight: 72,
              borderRadius: '0.5rem',
              overflow: 'hidden',
              padding: '1rem 0rem 1rem 1rem',
              background: 'linear-gradient(105deg, #4A2008 0%, #1C0A02 60%, #110601 100%)',
              textAlign: 'left',
            }}
          >
            {/* Left: text */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, zIndex: 2, alignItems: 'flex-start', textAlign: 'left' }}>
              <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: 15, fontWeight: 700, color: '#FFFFFF' }}>
                  End early, earn +5 points
                </p>
                <img src={ArrowRight} alt="" style={{ width: 16, height: 16, objectFit: 'contain', filter: 'brightness(0) invert(1)', flexShrink: 0 }} />
              </div>
              <p style={{ margin: 0, fontFamily: 'Geist, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.50)' }}>
                Frees the slot for your neighbours
              </p>
            </div>

            {/* Right: coin image */}
            <img
              src={EndEarlyImg}
              alt="coin"
              style={{
                position: 'absolute',
                right: -8,
                bottom: -8,
                width: 88,
                height: 88,
                objectFit: 'contain',
                background: 'transparent',
                zIndex: 1,
              }}
            />
          </button>

          {/* ── Pay Button ── */}
          {paying ? (
            <div className="w-full rounded-[10px]" style={{ background: 'rgba(113,174,255,0.41)', padding: 2 }}>
              <div className="w-full flex items-center justify-center gap-2 rounded-[10px]"
                style={{ background: '#0121ff', paddingTop: 10, paddingBottom: 10, boxShadow: 'inset 0.292px 0.292px 0px rgba(255,255,255,0.05), inset 0px -1.167px 1.167px -0.292px #4b98ff, inset 0px 1.167px 1.167px rgba(255,255,255,0.25)' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="animate-spin">
                  <circle cx="9" cy="9" r="7" stroke="rgba(255,255,255,0.25)" strokeWidth="2.5"/>
                  <path d="M9 2a7 7 0 017 7" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
                <span className="text-[14px] font-semibold text-white" style={{ fontFamily: 'Geist, sans-serif' }}>Processing…</span>
              </div>
            </div>
          ) : (
            <PrimaryButton label="Pay ₹160" showIcon onClick={handlePay} />
          )}

        </div>
      </div>{/* end scrollable */}

      {/* ── Streak Sheet ── */}
      <BottomSheet visible={showStreakSheet} onClose={() => setShowStreakSheet(false)} title="Your Streak System">
        <div className="px-5 pb-8 flex flex-col gap-5">
          <div className="flex items-center justify-center gap-4 py-2">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#fee2e2' }}>
                <div className="w-5 h-5 rounded-full bg-[#ef4444]" />
              </div>
              <span className="text-[11px]" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'Geist, sans-serif' }}>Lost</span>
            </div>
            {[1, 2].map(i => (
              <div key={i} className="flex flex-col items-center gap-1.5">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: '#dcfce7' }}>
                  <div className="w-5 h-5 rounded-full bg-[#16a34a]" />
                </div>
                <span className="text-[11px]" style={{ color: 'rgba(0,0,0,0.4)', fontFamily: 'Geist, sans-serif' }}>Left</span>
              </div>
            ))}
          </div>
          {['You get 3 streaks per week', 'Missing a booked slot = lose 1 streak', 'Lose all 3 = 1 week suspension', 'Book and show up to maintain streaks'].map(text => (
            <div key={text} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0121ff] mt-[6px] shrink-0" />
              <p className="text-[14px] text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{text}</p>
            </div>
          ))}
        </div>
      </BottomSheet>

      {/* ── Rewards Sheet ── */}
      <BottomSheet visible={showRewardsSheet} onClose={() => setShowRewardsSheet(false)} title="End Early Rewards">
        <div className="px-5 pb-8 flex flex-col gap-5">
          <div className="flex items-center justify-center py-2">
            <div className="flex items-center gap-3 px-5 py-3 rounded-[14px]" style={{ background: '#fef9c3', border: '1.5px solid #fcd34d' }}>
              <img src={EndEarlyImg} alt="coin" style={{ width: 44, height: 44, objectFit: 'contain', borderRadius: '50%' }} />
              <div>
                <p className="text-[12px]" style={{ color: 'rgba(0,0,0,0.45)', fontFamily: 'Geist, sans-serif' }}>Your points</p>
                <p className="text-[20px] font-bold text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>20 pts</p>
              </div>
            </div>
          </div>
          {['Finish charging before your slot ends', 'Tap End Session when done', 'Earn +5 bonus points instantly'].map(text => (
            <div key={text} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0121ff] mt-[6px] shrink-0" />
              <p className="text-[14px] text-[#141414]" style={{ fontFamily: 'Geist, sans-serif' }}>{text}</p>
            </div>
          ))}
        </div>
      </BottomSheet>

      {/* iOS home indicator */}
      <div
        className="absolute bottom-0 left-0 right-0 flex justify-center items-center bg-white pointer-events-none"
        style={{ height: 34, zIndex: 60 }}
      >
        <div className="w-[134px] h-[5px] rounded-full bg-[#141414]" />
      </div>

    </div>
  )
}
