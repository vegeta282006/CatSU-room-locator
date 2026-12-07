import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Building2,
  Check,
  ChevronDown,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { Building, FloorLevel, Room, RoomType } from '../types';
import { CsuSeal } from './CsuSeal';

interface FindRoomViewProps {
  rooms: Room[];
  buildings: Building[];
  searchQuery: string;
  selectedBuilding: string;
  selectedFloor: string;
  selectedType: string;
  onSearchChange: (q: string) => void;
  onBuildingChange: (b: string) => void;
  onFloorChange: (f: string) => void;
  onTypeChange: (t: string) => void;
  onResetFilters: () => void;
  onSelectRoom: (room: Room) => void;
}

type OpenDropdown = 'building' | 'floor' | 'type' | null;

const FLOOR_OPTIONS: Array<'All' | FloorLevel> = [
  'All',
  '1st Floor',
  '2nd Floor',
  '3rd Floor',
];

const TYPE_OPTIONS: Array<'All' | RoomType> = [
  'All',
  'Room',
  'Laboratory',
  'Office',
  'Lecture Hall',
  'Library',
];

export const FindRoomView: React.FC<FindRoomViewProps> = ({
  rooms,
  buildings,
  searchQuery,
  selectedBuilding,
  selectedFloor,
  selectedType,
  onSearchChange,
  onBuildingChange,
  onFloorChange,
  onTypeChange,
  onResetFilters,
  onSelectRoom,
}) => {
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const filterContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterContainerRef.current &&
        !filterContainerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const buildingOptions = useMemo(() => {
    const names = buildings
      .filter((b) => b.id !== 'stu' && b.id !== 'laboratory')
      .map((b) => b.name);
    return ['All', ...names];
  }, [buildings]);

  const filteredRooms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rooms.filter((room) => {
      const matchesSearch =
        !q ||
        room.name.toLowerCase().includes(q) ||
        room.code.toLowerCase().includes(q) ||
        room.building.toLowerCase().includes(q) ||
        room.floor.toLowerCase().includes(q) ||
        room.type.toLowerCase().includes(q) ||
        room.landmarks.toLowerCase().includes(q);

      const matchesBuilding =
        selectedBuilding === 'All' || room.building === selectedBuilding;
      const matchesFloor = selectedFloor === 'All' || room.floor === selectedFloor;
      const matchesType = selectedType === 'All' || room.type === selectedType;

      return matchesSearch && matchesBuilding && matchesFloor && matchesType;
    });
  }, [rooms, searchQuery, selectedBuilding, selectedFloor, selectedType]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedBuilding !== 'All' ||
    selectedFloor !== 'All' ||
    selectedType !== 'All';

  return (
    <div className="pb-24">
      {/* Curved Deep Navy Header */}
      <div className="relative bg-[#000080] text-white overflow-hidden">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-8 sm:pb-20 flex items-center gap-3.5 sm:gap-5">
          <CsuSeal className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-md" />
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-normal text-white/95 leading-tight">
              Catanduanes State University
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight mt-0.5">
              Find a Room
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-white/90 max-w-md leading-snug">
              Search for classrooms, buildings, or room numbers to find the exact location
            </p>
          </div>
        </div>

        {/* Asymmetric Golden Yellow & Page-Background Curve */}
        <svg
          viewBox="0 0 1200 160"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-20 sm:h-28 block pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M0,56 C360,150 840,150 1200,15 L1200,160 L0,160 Z"
            fill="#FACC15"
          />
          <path
            d="M0,72 C360,170 840,168 1200,28 L1200,160 L0,160 Z"
            fill="#F5F6FA"
          />
        </svg>
      </div>

      {/* Search & Filter Controls */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search room name, code (e.g. CLAB 1, Registrar, ITRM 1)..."
            aria-label="Search rooms"
            className="w-full h-12 pl-12 pr-11 rounded-full bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#080B74]/25 focus:border-[#080B74]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Result Count & Reset */}
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-slate-800 tabular-nums">
            Found {filteredRooms.length} {filteredRooms.length === 1 ? 'Room' : 'Rooms'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#080B74] hover:underline py-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* 3 Filter Dropdowns (Matches Android Compact - 10 & 11) */}
        <div
          ref={filterContainerRef}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 relative z-20"
        >
          {/* Building Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'building' ? null : 'building'))
              }
              aria-expanded={openDropdown === 'building'}
              className={`w-full min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl bg-white border text-left flex items-center justify-between gap-1.5 shadow-2xs transition-colors cursor-pointer ${
                selectedBuilding !== 'All'
                  ? 'border-[#080B74] ring-1 ring-[#080B74]/15'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Building2 className="w-4 h-4 text-[#080B74] shrink-0 hidden xs:block sm:block" />
                <div className="min-w-0">
                  <span className="block text-[10px] text-slate-500 leading-none">
                    Building
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-slate-900 truncate mt-1">
                    {selectedBuilding === 'All' ? 'All' : selectedBuilding.replace(' Building', '')}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                  openDropdown === 'building' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'building' && (
              <div className="absolute left-0 top-[54px] w-56 sm:w-64 max-h-72 overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-xl py-1 z-40">
                {buildingOptions.map((option) => {
                  const active = selectedBuilding === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        onBuildingChange(option);
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#080B74]/8 text-[#080B74] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="truncate">{option}</span>
                      {active && <Check className="w-4 h-4 text-[#080B74] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Floor Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'floor' ? null : 'floor'))}
              aria-expanded={openDropdown === 'floor'}
              className={`w-full min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl bg-white border text-left flex items-center justify-between gap-1.5 shadow-2xs transition-colors cursor-pointer ${
                selectedFloor !== 'All'
                  ? 'border-[#080B74] ring-1 ring-[#080B74]/15'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-[#080B74] shrink-0 hidden xs:block sm:block" />
                <div className="min-w-0">
                  <span className="block text-[10px] text-slate-500 leading-none">
                    Floor
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-slate-900 truncate mt-1">
                    {selectedFloor}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                  openDropdown === 'floor' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'floor' && (
              <div className="absolute left-0 sm:left-auto sm:right-0 top-[54px] w-44 sm:w-52 rounded-xl bg-white border border-slate-200 shadow-xl py-1 z-40">
                {FLOOR_OPTIONS.map((option) => {
                  const active = selectedFloor === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        onFloorChange(option);
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#080B74]/8 text-[#080B74] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Check className="w-4 h-4 text-[#080B74] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Type Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenDropdown((prev) => (prev === 'type' ? null : 'type'))}
              aria-expanded={openDropdown === 'type'}
              className={`w-full min-h-[48px] px-2.5 sm:px-4 py-2 rounded-xl bg-white border text-left flex items-center justify-between gap-1.5 shadow-2xs transition-colors cursor-pointer ${
                selectedType !== 'All'
                  ? 'border-[#080B74] ring-1 ring-[#080B74]/15'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Tag className="w-4 h-4 text-[#080B74] shrink-0 hidden xs:block sm:block" />
                <div className="min-w-0">
                  <span className="block text-[10px] text-slate-500 leading-none">
                    Type
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-slate-900 truncate mt-1">
                    {selectedType}
                  </span>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                  openDropdown === 'type' ? 'rotate-180' : ''
                }`}
              />
            </button>

            {openDropdown === 'type' && (
              <div className="absolute right-0 top-[54px] w-44 sm:w-52 rounded-xl bg-white border border-slate-200 shadow-xl py-1 z-40">
                {TYPE_OPTIONS.map((option) => {
                  const active = selectedType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        onTypeChange(option);
                        setOpenDropdown(null);
                      }}
                      className={`w-full px-3.5 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#080B74]/8 text-[#080B74] font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{option}</span>
                      {active && <Check className="w-4 h-4 text-[#080B74] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Rooms List / Responsive Grid */}
        {filteredRooms.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
              <MapPin className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">No matching rooms found</h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Try clearing your building or floor filters, or search by room code such as
              CLAB 1, Registrar, or ITRM 1.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-[#080B74] text-white text-sm font-semibold hover:bg-[#050859] transition-colors cursor-pointer"
            >
              Show all rooms
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3 pt-1">
            {filteredRooms.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectRoom(room)}
                className="group bg-white rounded-2xl border border-slate-100 hover:border-[#000080]/30 shadow-2xs hover:shadow-md transition-all p-3.5 sm:px-4 flex items-center gap-4 text-left cursor-pointer"
              >
                <div className="w-20 h-20 bg-[#D9D9D9] shrink-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-10 h-10"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="40" height="40" rx="6" fill="#8C8C8C" />
                    <circle cx="17" cy="17" r="3.5" fill="#D9D9D9" />
                    <path
                      d="M10 36 L19 24 L25 31 L30 26 L38 36 Z"
                      fill="#D9D9D9"
                    />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-extrabold text-[#000080] leading-tight truncate">
                    {room.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-600 leading-snug mt-0.5 truncate">
                    {room.building}
                  </p>
                  <p className="text-xs text-slate-500 leading-snug mt-0.5 pl-4 truncate">
                    {room.floor}
                  </p>
                  <span className="inline-flex items-center justify-center min-w-[88px] mt-1.5 px-3 py-0.5 rounded-full bg-[#B3C0FA] text-[#3E4E9C] text-[11px] font-medium">
                    {room.type}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
