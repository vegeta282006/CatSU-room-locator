import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  Clock,
  Layers,
  MapPin,
  Navigation,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Building, Room } from '../types';
import { CsuSeal } from './CsuSeal';

interface CampusMapViewProps {
  buildings: Building[];
  rooms: Room[];
  selectedBuildingId: string;
  onSelectBuildingId: (id: string) => void;
  onSelectRoom: (room: Room) => void;
  onOpenBuildingRooms: (buildingName: string) => void;
  onBack?: () => void;
}

export const CampusMapView: React.FC<CampusMapViewProps> = ({
  buildings,
  rooms,
  selectedBuildingId,
  onSelectBuildingId,
  onSelectRoom,
  onOpenBuildingRooms,
  onBack,
}) => {
  const [zoom, setZoom] = useState(1);
  const [floorFilter, setFloorFilter] = useState<string>('All');

  const selectedBuilding = useMemo(
    () => buildings.find((b) => b.id === selectedBuildingId) || buildings[0],
    [buildings, selectedBuildingId]
  );

  const buildingRooms = useMemo(() => {
    return rooms.filter(
      (r) =>
        r.buildingId === selectedBuilding.id &&
        (floorFilter === 'All' || r.floor === floorFilter)
    );
  }, [rooms, selectedBuilding.id, floorFilter]);

  const availableFloors = useMemo(() => {
    const allForBldg = rooms.filter((r) => r.buildingId === selectedBuilding.id);
    const floors = Array.from(new Set(allForBldg.map((r) => r.floor)));
    return ['All', ...floors];
  }, [rooms, selectedBuilding.id]);

  const selectBldg = (id: string) => {
    onSelectBuildingId(id);
    setFloorFilter('All');
  };

  const isSelected = (id: string) => selectedBuilding.id === id;

  return (
    <div className="pb-24">
      {/* Header Banner */}
      <div className="relative bg-[#080B74] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:py-10 flex items-center gap-4">
          <CsuSeal className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-md" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#FACC15]">
              Catanduanes State University
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              CatSU Map
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-200 max-w-xl leading-snug">
              Tap any building on the campus to trace the walking route from the Flag pole and
              view its rooms.
            </p>
          </div>
        </div>
        <svg
          viewBox="0 0 1200 72"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block"
          aria-hidden="true"
        >
          <path d="M0,0 Q600,72 1200,0 L1200,72 L0,72 Z" fill="#FACC15" />
          <path d="M0,12 Q600,80 1200,12 L1200,72 L0,72 Z" fill="#F5F6FA" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive CSU MAP Canvas (Matches attached image_23514912.png) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Go back"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-800 hover:bg-slate-100 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#080B74]">
                <Navigation className="w-4 h-4 text-[#22C55E]" />
                <span>CatSU Map</span>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
                aria-label="Zoom out map"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-slate-500 w-11 text-center tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                aria-label="Zoom in map"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Map Viewport */}
          <div className="overflow-auto bg-[#D4D4D4] max-h-[380px] sm:max-h-[520px] lg:max-h-[640px]">
            <div
              className="mx-auto transition-transform duration-150 origin-top"
              style={{
                width: `${zoom * 100}%`,
                maxWidth: zoom === 1 ? '460px' : 'none',
                minWidth: '330px',
              }}
            >
              <svg
                viewBox="0 0 460 760"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive CatSU Campus Map"
              >
                {/* Grey Campus Ground */}
                <rect x="0" y="0" width="460" height="760" fill="#D4D4D4" />

                {/* White Campus Roads & Paths */}
                {/* Main North-South Road curving top-right */}
                <path
                  d="M 332 0 L 320 96 L 278 122 L 278 760"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="10"
                  strokeLinejoin="round"
                />
                {/* Spur road toward oval/men dorm */}
                <rect x="278" y="232" width="52" height="9" fill="#FFFFFF" />

                {/* Left inner vertical road */}
                <rect x="151" y="425" width="9" height="210" fill="#FFFFFF" />
                {/* West perimeter road */}
                <rect x="94" y="346" width="9" height="360" fill="#FFFFFF" />
                {/* East outer vertical road */}
                <rect x="351" y="425" width="9" height="210" fill="#FFFFFF" />

                {/* Horizontal Grid Roads */}
                <rect x="94" y="422" width="248" height="9" fill="#FFFFFF" />
                <rect x="100" y="532" width="256" height="9" fill="#FFFFFF" />
                <rect x="0" y="630" width="460" height="10" fill="#FFFFFF" />
                {/* Bottom perimeter return path */}
                <rect x="94" y="704" width="66" height="8" fill="#FFFFFF" />

                {/* Front Lawn (Dark Green Split Quadrangle + Circular Fountain) */}
                <rect x="164" y="644" width="104" height="84" fill="#FFFFFF" />
                <rect x="167" y="646" width="46" height="80" fill="#064E03" />
                <rect x="219" y="646" width="46" height="80" fill="#064E03" />
                <circle
                  cx="216"
                  cy="660"
                  r="11"
                  fill="#D1D5DB"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />

                {/* Athletics Track & Field Oval (Top Right) */}
                <g
                  onClick={() => selectBldg('oval')}
                  className="cursor-pointer"
                >
                  {/* Outer Blue Track */}
                  <rect
                    x="342"
                    y="126"
                    width="96"
                    height="194"
                    rx="48"
                    fill="#6685FF"
                    stroke={isSelected('oval') ? '#080B74' : 'none'}
                    strokeWidth={isSelected('oval') ? '3' : '0'}
                  />
                  {/* White Lane */}
                  <rect x="348" y="132" width="84" height="182" rx="42" fill="#FFFFFF" />
                  {/* Inner Blue Track */}
                  <rect x="354" y="138" width="72" height="170" rx="36" fill="#6685FF" />
                  {/* Inner White Track */}
                  <rect x="360" y="144" width="60" height="158" rx="30" fill="#FFFFFF" />
                  {/* Green Field */}
                  <rect x="367" y="152" width="46" height="142" rx="23" fill="#076A07" />
                </g>

                {/* MEN DORM */}
                <g onClick={() => selectBldg('men-dorm')} className="cursor-pointer">
                  <rect
                    x="215"
                    y="270"
                    width="48"
                    height="42"
                    fill={isSelected('men-dorm') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('men-dorm') ? '#FACC15' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="239"
                    y="293"
                    textAnchor="middle"
                    fontSize="5.8"
                    fontWeight="700"
                    fill={isSelected('men-dorm') ? '#FFFFFF' : '#1E293B'}
                  >
                    MEN DORM
                  </text>
                </g>

                {/* Far-Left Small Block above CBA */}
                <rect x="68" y="362" width="22" height="32" fill="#FFFFFF" />

                {/* CBA */}
                <g onClick={() => selectBldg('cba')} className="cursor-pointer">
                  <rect
                    x="108"
                    y="368"
                    width="44"
                    height="48"
                    fill={isSelected('cba') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cba') ? '#FACC15' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="130"
                    y="394"
                    textAnchor="middle"
                    fontSize="6.5"
                    fontWeight="700"
                    fill={isSelected('cba') ? '#FFFFFF' : '#1E293B'}
                  >
                    CBA
                  </text>
                </g>

                {/* CAF (Top horizontal + Right annex) */}
                <g onClick={() => selectBldg('caf')} className="cursor-pointer">
                  <rect
                    x="170"
                    y="368"
                    width="56"
                    height="15"
                    fill={isSelected('caf') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('caf') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <path
                    d="M235 366 H270 V390 H258 V380 H235 Z"
                    fill={isSelected('caf') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('caf') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="198"
                    y="378"
                    textAnchor="middle"
                    fontSize="5.8"
                    fontWeight="700"
                    fill={isSelected('caf') ? '#FFFFFF' : '#1E293B'}
                  >
                    CAF
                  </text>
                  <text
                    x="252"
                    y="376"
                    textAnchor="middle"
                    fontSize="5.8"
                    fontWeight="700"
                    fill={isSelected('caf') ? '#FFFFFF' : '#1E293B'}
                  >
                    CAF
                  </text>
                </g>

                {/* CEA / Upper Academic L-Shapes */}
                <g onClick={() => selectBldg('cea')} className="cursor-pointer">
                  <path
                    d="M170 390 H190 V404 H226 V418 H170 Z"
                    fill={isSelected('cea') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cea') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <path
                    d="M250 390 H270 V418 H235 V404 H250 Z"
                    fill={isSelected('cea') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cea') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="198"
                    y="413"
                    textAnchor="middle"
                    fontSize="5.5"
                    fontWeight="700"
                    fill={isSelected('cea') ? '#FFFFFF' : '#1E293B'}
                  >
                    CEA
                  </text>
                  <text
                    x="254"
                    y="413"
                    textAnchor="middle"
                    fontSize="5.5"
                    fontWeight="700"
                    fill={isSelected('cea') ? '#FFFFFF' : '#1E293B'}
                  >
                    CEA
                  </text>
                </g>

                {/* CHUMS */}
                <g onClick={() => selectBldg('chums')} className="cursor-pointer">
                  <rect
                    x="114"
                    y="452"
                    width="30"
                    height="15"
                    fill={isSelected('chums') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('chums') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="129"
                    y="462"
                    textAnchor="middle"
                    fontSize="5.5"
                    fontWeight="700"
                    fill={isSelected('chums') ? '#FFFFFF' : '#1E293B'}
                  >
                    CHUMS
                  </text>
                </g>

                {/* COS */}
                <g onClick={() => selectBldg('cos')} className="cursor-pointer">
                  <rect
                    x="114"
                    y="472"
                    width="30"
                    height="15"
                    fill={isSelected('cos') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cos') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="129"
                    y="482"
                    textAnchor="middle"
                    fontSize="5.5"
                    fontWeight="700"
                    fill={isSelected('cos') ? '#FFFFFF' : '#1E293B'}
                  >
                    COS
                  </text>
                </g>

                {/* Lower strip in CHUMS/COS block */}
                <rect x="108" y="514" width="40" height="12" fill="#FFFFFF" />

                {/* CICT */}
                <g onClick={() => selectBldg('cict')} className="cursor-pointer">
                  <rect
                    x="170"
                    y="452"
                    width="30"
                    height="42"
                    fill={isSelected('cict') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cict') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="185"
                    y="475"
                    textAnchor="middle"
                    fontSize="6"
                    fontWeight="700"
                    fill={isSelected('cict') ? '#FFFFFF' : '#1E293B'}
                  >
                    CICT
                  </text>
                </g>
                {/* Small annex below CICT */}
                <rect x="170" y="502" width="44" height="24" fill="#FFFFFF" />

                {/* Unlabeled Campus Building Block */}
                <g onClick={() => selectBldg('stu')} className="cursor-pointer">
                  <rect
                    x="216"
                    y="454"
                    width="50"
                    height="19"
                    fill={isSelected('stu') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('stu') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                </g>

                {/* LABORATORY */}
                <g onClick={() => selectBldg('laboratory')} className="cursor-pointer">
                  <rect
                    x="224"
                    y="486"
                    width="44"
                    height="42"
                    fill={isSelected('laboratory') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('laboratory') ? '#FACC15' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="246"
                    y="509"
                    textAnchor="middle"
                    fontSize="5.2"
                    fontWeight="700"
                    fill={isSelected('laboratory') ? '#FFFFFF' : '#1E293B'}
                  >
                    LABORATORY
                  </text>
                </g>

                {/* WOMEN DORM (L-shaped block on east side) */}
                <g onClick={() => selectBldg('women-dorm')} className="cursor-pointer">
                  <path
                    d="M286 500 H304 V513 H348 V527 H286 Z"
                    fill={isSelected('women-dorm') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('women-dorm') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="320"
                    y="522"
                    textAnchor="middle"
                    fontSize="5.1"
                    fontWeight="700"
                    fill={isSelected('women-dorm') ? '#FFFFFF' : '#1E293B'}
                  >
                    WOMEN DORM
                  </text>
                </g>

                {/* LIBRARY & surrounding lower-left blocks */}
                <rect x="110" y="544" width="38" height="16" fill="#FFFFFF" />
                <rect x="110" y="578" width="13" height="28" fill="#FFFFFF" />
                <g onClick={() => selectBldg('lib')} className="cursor-pointer">
                  <rect
                    x="130"
                    y="568"
                    width="18"
                    height="36"
                    fill={isSelected('lib') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('lib') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="139"
                    y="588"
                    textAnchor="middle"
                    fontSize="5"
                    fontWeight="700"
                    fill={isSelected('lib') ? '#FFFFFF' : '#1E293B'}
                  >
                    LIBRARY
                  </text>
                </g>
                <rect x="120" y="610" width="28" height="12" fill="#FFFFFF" />

                {/* Middle Courtyard Blocks & COED */}
                <rect x="166" y="550" width="32" height="16" fill="#FFFFFF" />
                <rect x="220" y="550" width="22" height="12" fill="#FFFFFF" />
                <g onClick={() => selectBldg('coed')} className="cursor-pointer">
                  <rect
                    x="244"
                    y="546"
                    width="24"
                    height="38"
                    fill={isSelected('coed') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('coed') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="256"
                    y="567"
                    textAnchor="middle"
                    fontSize="5.8"
                    fontWeight="700"
                    fill={isSelected('coed') ? '#FFFFFF' : '#1E293B'}
                  >
                    COED
                  </text>
                </g>

                {/* MAIN BLDG. (Rounded Stadium Pill Shape) */}
                <g onClick={() => selectBldg('main')} className="cursor-pointer">
                  <rect
                    x="166"
                    y="592"
                    width="90"
                    height="32"
                    rx="14"
                    fill={isSelected('main') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('main') ? '#FACC15' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="211"
                    y="610"
                    textAnchor="middle"
                    fontSize="6.4"
                    fontWeight="700"
                    fill={isSelected('main') ? '#FFFFFF' : '#1E293B'}
                  >
                    MAIN BLDG.
                  </text>
                </g>

                {/* GYMNASIUM (Oval) */}
                <g onClick={() => selectBldg('gym')} className="cursor-pointer">
                  <ellipse
                    cx="316"
                    cy="582"
                    rx="25"
                    ry="38"
                    fill={isSelected('gym') ? '#080B74' : '#FAF5F5'}
                    stroke={isSelected('gym') ? '#FACC15' : 'none'}
                    strokeWidth="2.5"
                  />
                  <text
                    x="316"
                    y="584"
                    textAnchor="middle"
                    fontSize="5.8"
                    fontWeight="700"
                    fill={isSelected('gym') ? '#FFFFFF' : '#1E293B'}
                  >
                    GYMNASIUM
                  </text>
                </g>

                {/* Far-Left F-Shaped & E-Shaped Buildings (Auditorium / Academic West) */}
                <path
                  d="M60 462 H86 V475 H73 V496 H86 V508 H73 V524 H60 Z"
                  fill="#FFFFFF"
                />
                <g onClick={() => selectBldg('aud')} className="cursor-pointer">
                  <path
                    d="M54 544 H92 V558 H70 V574 H92 V587 H70 V604 H92 V620 H54 Z"
                    fill={isSelected('aud') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('aud') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                </g>

                {/* Far-Right Backwards-E Buildings (CIT / Tech Wings) */}
                <path
                  d="M366 436 H408 V514 H366 V500 H392 V482 H366 V468 H392 V450 H366 Z"
                  fill="#FFFFFF"
                />
                <g onClick={() => selectBldg('cit')} className="cursor-pointer">
                  <path
                    d="M364 542 H404 V620 H364 V606 H388 V588 H364 V574 H388 V556 H364 Z"
                    fill={isSelected('cit') ? '#080B74' : '#FFFFFF'}
                    stroke={isSelected('cit') ? '#FACC15' : 'none'}
                    strokeWidth="2"
                  />
                  <text
                    x="396"
                    y="583"
                    textAnchor="middle"
                    fontSize="5.5"
                    fontWeight="700"
                    fill={isSelected('cit') ? '#FACC15' : '#475569'}
                  >
                    CIT
                  </text>
                </g>

                {/* Bottom Campus Outbuildings (Below Main Road) */}
                {/* U-shape + small L-shape bottom left */}
                <path
                  d="M52 648 H64 V668 H74 V648 H86 V678 H52 Z"
                  fill="#FFFFFF"
                />
                <path d="M48 684 H74 V694 H60 V700 H48 Z" fill="#FFFFFF" />
                {/* H-shaped building left of lawn */}
                <path
                  d="M108 650 H120 V668 H138 V650 H150 V696 H138 V684 H120 V696 H108 Z"
                  fill="#FFFFFF"
                />
                {/* Parallel strips & blocks bottom right */}
                <rect x="288" y="650" width="13" height="52" fill="#FFFFFF" />
                <rect x="312" y="650" width="13" height="52" fill="#FFFFFF" />
                <rect x="342" y="650" width="10" height="15" fill="#FFFFFF" />
                <rect x="380" y="668" width="24" height="34" fill="#FFFFFF" />

                {/* Active Green Walking Route Line (Matches reference green path) */}
                {selectedBuilding.routePoints && (
                  <g pointerEvents="none">
                    <polyline
                      points={selectedBuilding.routePoints}
                      fill="none"
                      stroke="#22C55E"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="215" cy="642" r="3.5" fill="#22C55E" />
                  </g>
                )}
              </svg>
            </div>
          </div>

          {/* Quick Building Chips Strip */}
          <div className="px-4 py-3 border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
            {buildings
              .filter((b) => b.id !== 'stu' && b.id !== 'aud')
              .map((b) => {
                const active = b.id === selectedBuilding.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => selectBldg(b.id)}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#080B74] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {b.shortName}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Selected Building Details & Room Directory Panel */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="relative h-40 bg-gradient-to-br from-[#0E1494] via-[#080B74] to-[#050859]">
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#050859]/90 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <p className="text-xs font-mono font-semibold text-[#FACC15]">
                {selectedBuilding.code}
              </p>
              <h2 className="text-xl font-extrabold">{selectedBuilding.name}</h2>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3 border-y border-slate-100 text-center">
              <div>
                <p className="text-[11px] text-slate-500">Floors</p>
                <p className="text-base font-bold text-[#080B74] tabular-nums inline-flex items-center gap-1 mt-0.5">
                  <Layers className="w-3.5 h-3.5" />
                  0
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">Total Rooms</p>
                <p className="text-base font-bold text-[#080B74] tabular-nums inline-flex items-center gap-1 mt-0.5">
                  <Building2 className="w-3.5 h-3.5" />
                  0
                </p>
              </div>
              <div>
                <p className="text-[11px] text-slate-500">From Plaza</p>
                <p className="text-base font-bold text-[#080B74] inline-flex items-center gap-1 mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  0
                </p>
              </div>
            </div>

            {/* Floor Tabs for Selected Building */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Directory ({buildingRooms.length})
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenBuildingRooms(selectedBuilding.name)}
                  className="text-xs font-semibold text-[#080B74] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Open in Finder</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {availableFloors.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {availableFloors.map((fl) => (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setFloorFilter(fl)}
                      className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer ${
                        floorFilter === fl
                          ? 'bg-[#080B74] text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              )}

              {buildingRooms.length > 0 && (
                <ul className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                  {buildingRooms.map((room) => (
                    <li key={room.id}>
                      <button
                        type="button"
                        onClick={() => onSelectRoom(room)}
                        className="w-full py-2.5 px-2 rounded-lg hover:bg-slate-50 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#080B74] truncate">
                            {room.name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {room.floor} Â· {room.type} Â· {room.code}
                          </p>
                        </div>
                        <MapPin className="w-4 h-4 text-[#EAB308] shrink-0" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
