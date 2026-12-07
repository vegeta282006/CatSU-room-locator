import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  Headphones,
  MapPin,
  Search,
} from 'lucide-react';
import {
  CAMPUS_IMAGES,
  CAMPUS_TOTAL_BUILDINGS_STAT,
  CAMPUS_TOTAL_ROOMS_STAT,
} from '../data/campusData';
import { AppView, Room, UserRole } from '../types';
import { CsuSeal } from './CsuSeal';

interface DashboardHomeProps {
  displayName: string;
  role: UserRole;
  rooms: Room[];
  onNavigate: (view: AppView) => void;
  onSearchSubmit: (query: string) => void;
  onSelectRoom: (room: Room) => void;
  onOpenHelpCenter: () => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  displayName,
  role,
  rooms,
  onNavigate,
  onSearchSubmit,
  onSelectRoom,
  onOpenHelpCenter,
}) => {
  const [quickSearch, setQuickSearch] = useState('');

  const instantMatches = useMemo(() => {
    const q = quickSearch.trim().toLowerCase();
    if (!q) return [];
    return rooms
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.code.toLowerCase().includes(q) ||
          r.building.toLowerCase().includes(q) ||
          r.type.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [quickSearch, rooms]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(quickSearch);
  };

  return (
    <div className="pb-24">
      {/* Full-Width Curved Campus Hero Banner */}
      <div className="relative w-full h-60 sm:h-72 md:h-80 bg-[#080B74] overflow-hidden">
        <img
          src={CAMPUS_IMAGES.campusBanner}
          alt="Catanduanes State University Main Campus"
          decoding="sync"
          loading="eager"
          className="w-full h-full object-cover object-[50%_42%] contrast-105 saturate-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#080B74]/80 via-[#080B74]/45 to-slate-900/15"
          aria-hidden="true"
        />

        <div className="absolute inset-x-0 top-6 sm:top-9 md:top-11 z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3.5 sm:gap-5">
          <CsuSeal className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 drop-shadow-md" />
          <div className="min-w-0 text-white">
            <p className="text-xs sm:text-sm font-normal text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] truncate">
              Catanduanes State University
            </p>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
              CatSU Room Locator
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/95 leading-snug max-w-sm drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
              Find your classroom, building, and navigate the campus with ease.
            </p>
          </div>
        </div>

        {/* Double-Wave Gold & Page-Background Bottom Edge */}
        <svg
          viewBox="0 0 1200 140"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-20 sm:h-24 md:h-28 z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,68 Q330,-10 730,104 L730,140 L0,140 Z"
            fill="#FACC15"
          />
          <path
            d="M780,124 Q1005,46 1200,66 L1200,140 L780,140 Z"
            fill="#FACC15"
          />
          <path
            d="M0,115 Q350,4 858,130 Q1030,68 1200,64 L1200,140 L0,140 Z"
            fill="#F5F6FA"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 md:pt-4 space-y-6 lg:space-y-8">

        {/* Greeting & Search Bar Section */}
        <section className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-600">Good Day,</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#080B74] tracking-tight">
                {role === 'admin' ? `${displayName}!` : `${displayName.toUpperCase()}!`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Welcome to CatSU. Let us help you find your way.
              </p>
            </div>
          </div>

          {/* Interactive Search Bar with Instant Suggestions */}
          <div className="relative">
            <form onSubmit={handleFormSubmit} className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search CLAB 1, Registrar, CICT Building, or floor..."
                aria-label="Search campus rooms"
                className="w-full h-12 pl-12 pr-28 rounded-full bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#080B74]/25 focus:border-[#080B74]"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] px-4 rounded-full bg-[#080B74] text-white text-xs font-semibold hover:bg-[#050859] transition-colors whitespace-nowrap cursor-pointer"
              >
                Search
              </button>
            </form>

            {instantMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-14 z-30 bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Quick matches</span>
                  <button
                    type="button"
                    onClick={() => onSearchSubmit(quickSearch)}
                    className="text-[#080B74] font-semibold hover:underline cursor-pointer"
                  >
                    View all results
                  </button>
                </div>
                <ul className="divide-y divide-slate-100">
                  {instantMatches.map((room) => (
                    <li key={room.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuickSearch('');
                          onSelectRoom(room);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-slate-50 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#080B74] truncate">{room.name}</p>
                          <p className="text-xs text-slate-500 truncate">
                            {room.building} Â· {room.floor} Â· {room.type}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        {/* 3 Quick Action Cards (Matches Android Compact - 2) */}
        <section aria-label="Quick Actions" className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-5">
          <button
            type="button"
            onClick={() => onNavigate('find-room')}
            className="group text-left rounded-2xl p-3 sm:p-5 bg-[#FAF4D6] hover:bg-[#F7ECC0] border border-[#FACC15]/40 transition-colors flex flex-col justify-between min-h-[146px] sm:min-h-[164px] cursor-pointer active:scale-[0.99]"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#EAB308] text-white flex items-center justify-center shadow-xs">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="mt-3 text-sm sm:text-base font-bold text-[#080B74] leading-snug">
                Find a Room
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-600 leading-snug">
                Search for classrooms and rooms
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <ArrowRight className="w-4 h-4 text-slate-700 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('find-room')}
            className="group text-left rounded-2xl p-3 sm:p-5 bg-[#E6E8EF] hover:bg-[#DCE0EA] border border-slate-300/70 transition-colors flex flex-col justify-between min-h-[146px] sm:min-h-[164px] cursor-pointer active:scale-[0.99]"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#525866] text-white flex items-center justify-center shadow-xs">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="mt-3 text-sm sm:text-base font-bold text-[#080B74] leading-snug">
                Building
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-600 leading-snug">
                View all campus buildings
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <ArrowRight className="w-4 h-4 text-slate-700 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('campus-map')}
            className="group text-left rounded-2xl p-3 sm:p-5 bg-[#F8D8DA] hover:bg-[#F5C6CA] border border-rose-200 transition-colors flex flex-col justify-between min-h-[146px] sm:min-h-[164px] cursor-pointer active:scale-[0.99]"
          >
            <div>
              <div className="w-10 h-10 rounded-full bg-[#B91C1C] text-white flex items-center justify-center shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="mt-3 text-sm sm:text-base font-bold text-[#080B74] leading-snug">
                Campus Map
              </h3>
              <p className="mt-1 text-[11px] sm:text-xs text-slate-600 leading-snug">
                Explore the campus layout
              </p>
            </div>
            <div className="flex justify-end pt-2">
              <ArrowRight className="w-4 h-4 text-slate-700 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </section>

        {/* Overview Section (2x2 on mobile, 4-col on desktop) */}
        <section aria-labelledby="overview-heading">
          <div className="flex items-center justify-between mb-3">
            <h3 id="overview-heading" className="text-base sm:text-lg font-bold text-[#080B74]">
              Overview
            </h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {rooms.length} indexed directory entries
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate('find-room')}
              className="text-left rounded-2xl p-4 bg-[#F7F6EB] hover:bg-[#F2F0DF] border border-slate-200/70 shadow-2xs transition-colors flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-[#EAB308] text-white flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-slate-700">Rooms</p>
                <p className="text-xl sm:text-2xl font-extrabold text-[#080B74] tabular-nums">
                  {CAMPUS_TOTAL_ROOMS_STAT.toLocaleString()}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('find-room')}
              className="text-left rounded-2xl p-4 bg-[#EBEDF2] hover:bg-[#E2E5ED] border border-slate-200/70 shadow-2xs transition-colors flex items-center gap-3.5 cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-[#5B606E] text-white flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-medium text-slate-700">Building</p>
                <p className="text-xl sm:text-2xl font-extrabold text-[#080B74] tabular-nums">
                  {CAMPUS_TOTAL_BUILDINGS_STAT}
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Need Help Banner Card (Matches Android Compact - 2) */}
        <section aria-label="Help Center">
          <div className="relative overflow-hidden rounded-2xl bg-[#E8E9F4] border border-indigo-200/70 px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4">
            {/* Subtle Sunrise Horizon Line Artwork */}
            <svg
              viewBox="0 0 220 90"
              className="absolute right-12 top-0 h-full w-48 opacity-20 pointer-events-none"
              aria-hidden="true"
            >
              <circle cx="110" cy="48" r="24" fill="#94A3B8" />
              <path d="M10 90 L70 42 L120 75 L165 36 L220 90 Z" fill="#64748B" />
            </svg>

            <div className="relative z-10 flex items-center gap-3.5 sm:gap-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-white/80 text-[#080B74] flex items-center justify-center shrink-0 border border-indigo-100">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-[#080B74]">Need Help</h3>
                <p className="text-xs text-slate-600 leading-snug">
                  Visit our help center for FAQs, campus building acronyms, and navigation support.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenHelpCenter}
              className="relative z-10 min-h-[40px] px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#080B74] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Help Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
