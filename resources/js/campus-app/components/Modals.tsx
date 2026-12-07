import React, { useState } from 'react';
import {
  Bell,
  Building2,
  Compass,
  HelpCircle,
  Layers,
  MapPin,
  Navigation,
  Users,
  X,
} from 'lucide-react';
import { CampusNotification, Room } from '../types';
import { CsuSeal } from './CsuSeal';

/* -------------------------------------------------------------------------- */
/* Room Detail Modal                                                          */
/* -------------------------------------------------------------------------- */
interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onShowOnMap: (buildingId: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onShowOnMap,
}) => {
  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="room-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-48 bg-white shrink-0">
          <img
            src="/assets/aistudio/image_38b58710.png"
            alt={`${room.name} interior`}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room details"
            className="absolute top-3 right-3 min-h-[40px] min-w-[40px] rounded-full bg-black/45 text-white hover:bg-black/65 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs font-mono font-semibold text-[#FACC15]">
              {room.code} · {room.type}
            </p>
            <h2 id="room-detail-title" className="text-2xl font-extrabold tracking-tight">
              {room.name}
            </h2>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          {/* Quick Specs */}
          <div className="grid grid-cols-3 gap-2.5 text-center bg-slate-50 rounded-2xl p-3 border border-slate-200/70">
            <div>
              <p className="text-[11px] text-slate-500">Building</p>
              <p className="text-xs font-bold text-[#080B74] mt-0.5 inline-flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{room.building.replace(' Building', '')}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Floor</p>
              <p className="text-xs font-bold text-[#080B74] mt-0.5 inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>{room.floor}</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Capacity</p>
              <p className="text-xs font-bold text-[#080B74] mt-0.5 inline-flex items-center gap-1 tabular-nums">
                <Users className="w-3.5 h-3.5 shrink-0" />
                <span>0 seats</span>
              </p>
            </div>
          </div>

          {/* Step-by-step Directions */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold text-[#080B74] flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-[#EAB308]" />
              <span>How to Get Here</span>
            </h3>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => onShowOnMap(room.buildingId)}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#080B74] text-white text-sm font-semibold hover:bg-[#050859] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4" />
              <span>Locate on Campus Map</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Admin Login Modal                                                          */
/* -------------------------------------------------------------------------- */
interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
  onLoginSuccess: (adminName: string) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  open,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('admin@catsu.edu.ph');
  const [password, setPassword] = useState('csuadmin');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your campus admin email and password.');
      return;
    }
    setError('');
    onLoginSuccess('CatSU Campus Admin');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#061448]/95 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close admin login"
        className="fixed top-4 right-4 min-h-[40px] min-w-[40px] rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative w-full max-w-[340px] sm:max-w-[360px] pt-16"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Overlapping Circular CSU Seal with Cutout Ring */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-32 h-32 rounded-full bg-[#061448] flex items-center justify-center">
          <CsuSeal className="w-28 h-28 drop-shadow-lg" />
        </div>

        {/* Frosted Navy Card */}
        <div className="rounded-2xl bg-gradient-to-b from-[#495679]/90 via-[#1B2956]/92 to-[#07154B]/95 px-6 sm:px-7 pt-20 pb-8 shadow-2xl">
          <div className="text-center">
            <h2
              id="admin-login-title"
              className="text-xl font-normal tracking-wide text-white"
            >
              CatSU ROOM LOCATOR
            </h2>
            <p className="mt-0.5 text-xs text-white/90">
              Find your destination with ease
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 space-y-3.5">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="USERNAME"
                aria-label="Admin email"
                className="w-full h-11 px-4 rounded-lg bg-gradient-to-b from-white to-slate-100 border-2 border-[#091C7A] text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>

            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="PASSWORD"
                aria-label="Admin password"
                className="w-full h-11 px-4 rounded-lg bg-gradient-to-b from-white to-slate-100 border-2 border-[#091C7A] text-sm text-slate-900 placeholder:text-slate-400 placeholder:text-xs focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-rose-300 text-center">{error}</p>
            )}

            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                className="min-w-[128px] px-8 py-2 rounded-lg bg-gradient-to-b from-[#1E3B9E] to-[#0B1E6E] border border-white/25 text-white text-xs sm:text-sm font-medium shadow-md hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
              >
                Log in
              </button>
            </div>

            <div className="pt-3 text-center">
              <button
                type="button"
                onClick={() => onLoginSuccess('CatSU Campus Admin')}
                className="text-xs text-white/90 underline underline-offset-4 hover:text-[#FACC15] transition-colors cursor-pointer"
              >
                1-Click Demo Admin Access
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Help Center Modal                                                          */
/* -------------------------------------------------------------------------- */
interface HelpCenterModalProps {
  open: boolean;
  onClose: () => void;
}

export const HelpCenterModal: React.FC<HelpCenterModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  const acronyms = [
    ['CICT', 'College of Information and Communications Technology'],
    ['CHUMS', 'College of Humanities and Social Sciences'],
    ['COS', 'College of Science'],
    ['CAF', 'College of Agriculture and Fisheries'],
    ['CEA', 'College of Engineering and Architecture'],
    ['COED', 'College of Education'],
    ['CIT', 'College of Industrial Technology'],
    ['CBA', 'College of Business and Accountancy'],
    ['OSSFACDPS', 'Office of Student Scholarship, Financial Assistance, Career Development, and Placement Services'],
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#080B74] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-[#FACC15]" />
            <h2 id="help-modal-title" className="text-lg font-bold">
              CatSU Help Center
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help center"
            className="min-h-[36px] min-w-[36px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-5">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#080B74]">How to Locate a Room</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Use the Find a Room tab to search by room code (such as CLAB 1 or ITRM 1) or
              office name (Registrar, Research Office). Filter by Building, Floor, and Type,
              then tap any card for step-by-step directions from the lobby.
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#080B74]">
              Campus Building Acronyms
            </h3>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {acronyms.map(([abbr, full]) => (
                <div key={abbr} className="px-3.5 py-2.5 flex items-center gap-3 bg-white">
                  <span className="font-mono text-xs font-bold text-[#080B74] w-28 shrink-0">
                    {abbr}
                  </span>
                  <span className="text-xs text-slate-600">{full}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#FAF4D6] p-4 flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#080B74] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-700 leading-relaxed">
              Need in-person assistance? Visit the Information Desk inside the Main Building
              1st Floor lobby directly behind the Fountain Plaza.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Notifications Modal                                                        */
/* -------------------------------------------------------------------------- */
interface NotificationsModalProps {
  open: boolean;
  notifications: CampusNotification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  open,
  notifications,
  onClose,
  onMarkAllRead,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#080B74] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#FACC15]" />
            <h2 id="notif-modal-title" className="text-base font-bold">
              Campus Notices
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-medium text-[#FACC15] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="min-h-[34px] min-w-[34px] rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4 divide-y divide-slate-100 overflow-y-auto">
          {notifications.map((n) => (
            <div key={n.id} className="py-3 first:pt-1 last:pb-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#080B74]">{n.title}</p>
                <span className="text-[11px] text-slate-400 shrink-0">{n.time}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{n.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
