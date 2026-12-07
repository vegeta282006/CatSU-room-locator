/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Compass, Home, MapPin, ShieldCheck } from 'lucide-react';
import {
  INITIAL_BUILDINGS,
  INITIAL_ROOMS,
} from './data/campusData';
import {
  AppView,
  Room,
  UserRole,
} from './types';
import { WelcomeScreen } from './components/WelcomeScreen';
import { DashboardHome } from './components/DashboardHome';
import { FindRoomView } from './components/FindRoomView';
import { CampusMapView } from './components/CampusMapView';
import { ProfileAdminView } from './components/ProfileAdminView';
import {
  AdminLoginModal,
  HelpCenterModal,
  RoomDetailModal,
} from './components/Modals';

const STORAGE_KEYS = {
  rooms: 'csu_locator_rooms_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const REMOVED_ROOM_IDS = new Set([
  'lib-main',
  'chums-203',
  'chums-101',
  'chums-301',
  'cos-chem-lab',
  'cos-201',
  'cos-bio-lab',
  'caf-102',
  'caf-201',
  'cea-drafting',
  'cea-301',
  'coed-105',
  'coed-204',
  'cit-103',
  'cit-302',
  'cba-201',
]);

export default function App() {
  const [enteredApp, setEnteredApp] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('home');
  const [role, setRole] = useState<UserRole>('guest');
  const [displayName, setDisplayName] = useState('Guest');

  const [rooms, setRooms] = useState<Room[]>(() =>
    loadFromStorage(STORAGE_KEYS.rooms, INITIAL_ROOMS)
      .filter((r) => !REMOVED_ROOM_IDS.has(r.id))
      .map((r) => {
        if (
          r.id === 'ossfactdps' &&
          (r.name === 'OSSFAC / TDPS' || r.name === 'ossfactdps')
        ) {
          return { ...r, name: 'OSSFACDPS' };
        }
        if (r.id === 'research-office' && r.building === 'Main Building') {
          return { ...r, building: 'CICT Building', buildingId: 'cict', code: 'CICT-104' };
        }
        if (r.building === 'University Library') {
          return { ...r, building: 'Library' };
        }
        if (r.building === 'University Auditorium') {
          return { ...r, building: 'Auditorium' };
        }
        if (r.building === 'CSU Gymnasium') {
          return { ...r, building: 'Gymnasium' };
        }
        if (r.id === 'main-cashier' && r.floor === '1st Floor') {
          return { ...r, floor: '2nd Floor', code: 'MAIN-202' };
        }
        return r;
      })
  );

  // Find a Room filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilding, setSelectedBuilding] = useState('All');
  const [selectedFloor, setSelectedFloor] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  // Campus Map state
  const [mapBuildingId, setMapBuildingId] = useState('women-dorm');

  // Modals state
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.rooms, JSON.stringify(rooms));
    } catch {
      // Ignore storage quota errors
    }
  }, [rooms]);

  const handleContinueGuest = (customName?: string) => {
    setRole('guest');
    setDisplayName(customName || 'Guest');
    setEnteredApp(true);
    setActiveView('home');
  };

  const handleAdminLoginSuccess = (adminName: string) => {
    setRole('admin');
    setDisplayName(adminName);
    setShowAdminLogin(false);
    setEnteredApp(true);
    setActiveView('admin');
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchFromHome = (query: string) => {
    setSearchQuery(query);
    setSelectedBuilding('All');
    setSelectedFloor('All');
    setSelectedType('All');
    handleNavigate('find-room');
  };

  const handleBrowseBuildingRooms = (buildingName: string) => {
    setSearchQuery('');
    setSelectedBuilding(buildingName);
    setSelectedFloor('All');
    setSelectedType('All');
    handleNavigate('find-room');
  };

  const handleLocateBuildingOnMap = (buildingId: string) => {
    setActiveRoom(null);
    setMapBuildingId(buildingId);
    handleNavigate('campus-map');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBuilding('All');
    setSelectedFloor('All');
    setSelectedType('All');
  };

  const handleAddRoom = (newRoom: Room) => {
    setRooms((prev) => [newRoom, ...prev]);
  };

  const handleUpdateRoom = (updated: Room) => {
    setRooms((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const handleDeleteRoom = (roomId: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] text-slate-900">
      {!enteredApp ? (
        <WelcomeScreen
          onContinueGuest={handleContinueGuest}
          onOpenAdminLogin={() => setShowAdminLogin(true)}
        />
      ) : (
        <>
          {/* Main Active View */}
          <main>
            {activeView === 'home' && (
              <DashboardHome
                displayName={displayName}
                role={role}
                rooms={rooms}
                onNavigate={handleNavigate}
                onSearchSubmit={handleSearchFromHome}
                onSelectRoom={(room) => setActiveRoom(room)}
                onOpenHelpCenter={() => setShowHelpCenter(true)}
              />
            )}

            {activeView === 'find-room' && (
              <FindRoomView
                rooms={rooms}
                buildings={INITIAL_BUILDINGS}
                searchQuery={searchQuery}
                selectedBuilding={selectedBuilding}
                selectedFloor={selectedFloor}
                selectedType={selectedType}
                onSearchChange={setSearchQuery}
                onBuildingChange={setSelectedBuilding}
                onFloorChange={setSelectedFloor}
                onTypeChange={setSelectedType}
                onResetFilters={handleResetFilters}
                onSelectRoom={(room) => setActiveRoom(room)}
              />
            )}

            {activeView === 'campus-map' && (
              <CampusMapView
                buildings={INITIAL_BUILDINGS}
                rooms={rooms}
                selectedBuildingId={mapBuildingId}
                onSelectBuildingId={setMapBuildingId}
                onSelectRoom={(room) => setActiveRoom(room)}
                onOpenBuildingRooms={handleBrowseBuildingRooms}
                onBack={() => handleNavigate('home')}
              />
            )}

            {activeView === 'admin' && role === 'admin' && (
              <ProfileAdminView
                displayName={displayName}
                rooms={rooms}
                buildings={INITIAL_BUILDINGS}
                onLogoutToWelcome={() => {
                  setEnteredApp(false);
                  setRole('guest');
                  setDisplayName('Guest');
                }}
                onSwitchToGuest={() => {
                  setRole('guest');
                  setDisplayName('Guest');
                  handleNavigate('home');
                }}
                onAddRoom={handleAddRoom}
                onUpdateRoom={handleUpdateRoom}
                onDeleteRoom={handleDeleteRoom}
              />
            )}
          </main>

          {/* Fixed Bottom Navigation Bar */}
          <nav
            aria-label="Bottom navigation"
            className="fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 px-6 grid grid-cols-3 items-center"
          >
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              <Home
                className={`w-5 h-5 ${
                  activeView === 'home' ? 'text-[#EAB308] fill-[#FACC15]/25' : 'text-slate-600'
                }`}
              />
              <span
                className={`text-[11px] font-semibold ${
                  activeView === 'home' ? 'text-[#EAB308]' : 'text-slate-600'
                }`}
              >
                Home
              </span>
              {activeView === 'home' && (
                <span className="absolute bottom-0 w-10 h-1 rounded-t-full bg-[#FACC15]" />
              )}
            </button>

            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  handleNavigate(activeView === 'find-room' ? 'campus-map' : 'find-room')
                }
                aria-label="Find a Room or Campus Map"
                className={`-mt-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg border-4 border-white transition-colors cursor-pointer ${
                  activeView === 'find-room' || activeView === 'campus-map'
                    ? 'bg-[#080B74] text-[#FACC15]'
                    : 'bg-slate-200 text-slate-700 hover:bg-[#080B74] hover:text-[#FACC15]'
                }`}
              >
                <MapPin className="w-6 h-6" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate(role === 'admin' ? 'admin' : 'campus-map')}
              className="relative min-h-[48px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              {role === 'admin' ? (
                <ShieldCheck
                  className={`w-5 h-5 ${
                    activeView === 'admin' ? 'text-[#080B74]' : 'text-slate-600'
                  }`}
                />
              ) : (
                <Compass
                  className={`w-5 h-5 ${
                    activeView === 'campus-map' ? 'text-[#080B74]' : 'text-slate-600'
                  }`}
                />
              )}
              <span
                className={`text-[11px] font-semibold ${
                  (role === 'admin' ? activeView === 'admin' : activeView === 'campus-map')
                    ? 'text-[#080B74]'
                    : 'text-slate-600'
                }`}
              >
                {role === 'admin' ? 'Admin' : 'Map'}
              </span>
              {(role === 'admin' ? activeView === 'admin' : activeView === 'campus-map') && (
                <span className="absolute bottom-0 w-10 h-1 rounded-t-full bg-[#080B74]" />
              )}
            </button>
          </nav>
        </>
      )}

      {/* Interactive Modals */}
      <RoomDetailModal
        room={activeRoom}
        onClose={() => setActiveRoom(null)}
        onShowOnMap={handleLocateBuildingOnMap}
      />

      <AdminLoginModal
        open={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onLoginSuccess={handleAdminLoginSuccess}
      />

      <HelpCenterModal
        open={showHelpCenter}
        onClose={() => setShowHelpCenter(false)}
      />
    </div>
  );
}
