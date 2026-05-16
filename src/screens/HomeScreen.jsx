import React, { useState, useRef, useMemo } from 'react'
import MapSection from '../components/MapSection'
import ChargerCard from '../components/ChargerCard'
import ChargerDetailSheet from '../components/ChargerDetailSheet'
import TimePickerSheet from '../components/TimePickerSheet'
import { CHARGERS, STATUS_CONFIG } from '../data/chargers'

// ISSUE 1: Use local asset files
import SearchSvg from '../../Assets/Search.svg'
import ScheduleSvg from '../../Assets/Schedule.svg'
import EditSvg from '../../Assets/edit.svg'

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('')
  const [selectedPin, setSelectedPin] = useState(null)
  const [highlightedCard, setHighlightedCard] = useState(null)
  const [selectedCharger, setSelectedCharger] = useState(null)
  const [timeSlot, setTimeSlot] = useState('5:30 – 6:30 PM')
  const [showTimePicker, setShowTimePicker] = useState(false)
  const cardRefs = useRef({})
  const cardListRef = useRef(null)

  const filteredChargers = useMemo(() => {
    if (!searchText.trim()) return CHARGERS
    const q = searchText.toLowerCase()
    return CHARGERS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        STATUS_CONFIG[c.status].label.toLowerCase().includes(q)
    )
  }, [searchText])

  const availableCount = filteredChargers.filter(c => c.status === 'available').length

  const handlePinTap = (chargerId) => {
    const next = selectedPin === chargerId ? null : chargerId
    setSelectedPin(next)
    setHighlightedCard(next)
    if (next) {
      const el = cardRefs.current[next]
      if (el && cardListRef.current) {
        const listTop = cardListRef.current.getBoundingClientRect().top
        const cardTop = el.getBoundingClientRect().top
        cardListRef.current.scrollBy({ top: cardTop - listTop - 12, behavior: 'smooth' })
      }
    }
  }

  const handleCardTap = (charger) => {
    setSelectedCharger(charger)
    setHighlightedCard(charger.id)
  }

  return (
    <div className="relative w-full h-full overflow-hidden fade-in">
      {/* MAP fills full height */}
      <MapSection selectedPin={selectedPin} onPinTap={handlePinTap} />

      {/* STATUS BAR (fake iOS) */}
      <div className="absolute top-0 left-0 right-0 h-[44px] flex items-center justify-between px-6 z-10 pointer-events-none">
        <span
          className="text-[17px] font-semibold text-[#141414]"
          style={{ fontFamily: "'SF Pro Display', Geist, sans-serif", fontWeight: 590 }}
        >
          9:41
        </span>
        <div className="flex items-center gap-1.5">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="#141414">
            <rect x="0" y="6" width="3" height="6" rx="1" />
            <rect x="5" y="4" width="3" height="8" rx="1" />
            <rect x="10" y="2" width="3" height="10" rx="1" />
            <rect x="15" y="0" width="3" height="12" rx="1" />
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="#141414" strokeWidth="1.5">
            <path d="M1 4.5C3.8 1.5 12.2 1.5 15 4.5" />
            <path d="M3.5 7C5.3 5 10.7 5 12.5 7" />
            <path d="M6 9.5C6.9 8.5 9.1 8.5 10 9.5" />
            <circle cx="8" cy="11.5" r="0.8" fill="#141414" stroke="none" />
          </svg>
          <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
            <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" stroke="#141414" strokeOpacity="0.35" />
            <rect x="2" y="2" width="16" height="9" rx="2" fill="#141414" />
            <path d="M23.5 4.5v4a2 2 0 000-4z" fill="#141414" fillOpacity="0.4" />
          </svg>
        </div>
      </div>

      {/* ISSUE 1: SEARCH BAR with local assets */}
      <div className="absolute top-[52px] left-4 right-4 flex items-center gap-3 z-10">
        <div
          className="flex-1 h-12 flex items-center gap-2 px-4 rounded-[12px] bg-white"
          style={{ boxShadow: '0 4px 22px rgba(20,20,20,0.09)', border: '1px solid #eee' }}
        >
          <img src={SearchSvg} alt="search" className="w-[18px] h-[18px] object-contain shrink-0" />
          <input
            type="text"
            placeholder="Find slots in your apartment"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="flex-1 text-[16px] bg-transparent outline-none text-[#141414] placeholder-[#8a8a8a]"
            style={{ fontFamily: 'Geist, sans-serif', fontWeight: 400 }}
          />
        </div>
        {/* ISSUE 1: Schedule icon */}
        <button
          className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-white active:scale-95 transition-transform shrink-0"
          style={{ border: '1.5px solid #0121ff' }}
          onClick={() => setShowTimePicker(true)}
        >
          <img src={ScheduleSvg} alt="schedule" className="w-6 h-6 object-contain" />
        </button>
      </div>

      {/* BOTTOM SHEET PANEL */}
      <div
        className="absolute left-0 right-0 bottom-0 z-20 rounded-t-[28px] bg-white"
        style={{ height: 420, boxShadow: '0 -4px 16px rgba(0,0,0,0.10)' }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-8 h-1 rounded-full bg-[#d9d9d9]" />
        </div>

        {/* ISSUE 5: Section header with 20px top, 16px bottom padding */}
        <div className="flex items-center justify-between px-4 pt-5 pb-4">
          <p
            className="text-[16px] font-semibold text-[#141414] leading-[24px] tracking-[-0.08px]"
            style={{ fontFamily: 'Geist, sans-serif' }}
          >
            {availableCount} Charger{availableCount !== 1 ? 's' : ''} Available
          </p>

          {/* ISSUE 1: Edit icon from local asset */}
          <button
            onClick={() => setShowTimePicker(true)}
            className="flex items-center gap-2 h-[34px] px-3 rounded-[8px] bg-white active:bg-[#f5f5f5] transition-colors"
            style={{ border: '1px solid #e8e7e7', boxShadow: '0 4px 9px rgba(20,20,20,0.09)' }}
          >
            <span
              className="text-[12px] text-[rgba(0,0,0,0.65)] tracking-[-0.06px] whitespace-nowrap"
              style={{ fontFamily: 'Geist, sans-serif' }}
            >
              {timeSlot}
            </span>
            <img src={EditSvg} alt="edit" className="w-3.5 h-3.5 object-contain" style={{ filter: 'brightness(0) saturate(100%)' }} />
          </button>
        </div>

        {/* Charger card list */}
        <div
          ref={cardListRef}
          className="flex flex-col gap-3 px-4 overflow-y-auto hide-scrollbar"
          style={{ height: 310, paddingBottom: 16 }}
        >
          {filteredChargers.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <p className="text-[14px] text-[rgba(0,0,0,0.4)]" style={{ fontFamily: 'Geist, sans-serif' }}>
                No chargers found
              </p>
            </div>
          ) : (
            filteredChargers.map((charger) => (
              <ChargerCard
                key={charger.id}
                charger={charger}
                isHighlighted={highlightedCard === charger.id}
                onTap={handleCardTap}
                cardRef={(el) => { cardRefs.current[charger.id] = el }}
              />
            ))
          )}
        </div>
      </div>

      {/* SHEETS */}
      <ChargerDetailSheet
        charger={selectedCharger}
        onClose={() => { setSelectedCharger(null); setHighlightedCard(null) }}
      />

      <TimePickerSheet
        visible={showTimePicker}
        currentSlot={timeSlot}
        onSelect={setTimeSlot}
        onClose={() => setShowTimePicker(false)}
      />
    </div>
  )
}
