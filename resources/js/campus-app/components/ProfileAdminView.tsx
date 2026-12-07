import React, { useState } from 'react';
import {
  LogOut,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { CAMPUS_IMAGES } from '../data/campusData';
import {
  Building,
  FloorLevel,
  Room,
  RoomType,
} from '../types';
import { CsuSeal } from './CsuSeal';

interface ProfileAdminViewProps {
  displayName: string;
  rooms: Room[];
  buildings: Building[];
  onLogoutToWelcome: () => void;
  onSwitchToGuest: () => void;
  onAddRoom: (room: Room) => void;
  onUpdateRoom: (room: Room) => void;
  onDeleteRoom: (roomId: string) => void;
}

const FLOORS: FloorLevel[] = ['1st Floor', '2nd Floor', '3rd Floor', '4th Floor'];
const TYPES: RoomType[] = ['Room', 'Laboratory', 'Office', 'Lecture Hall', 'Library'];

export const ProfileAdminView: React.FC<ProfileAdminViewProps> = ({
  displayName,
  rooms,
  buildings,
  onLogoutToWelcome,
  onSwitchToGuest,
  onAddRoom,
  onUpdateRoom,
  onDeleteRoom,
}) => {
  const [showRoomForm, setShowRoomForm] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [buildingId, setBuildingId] = useState(buildings[0]?.id || 'cict');
  const [floor, setFloor] = useState<FloorLevel>('1st Floor');
  const [type, setType] = useState<RoomType>('Room');

  const openCreateForm = () => {
    setEditingRoomId(null);
    setName('');
    setBuildingId('cict');
    setFloor('1st Floor');
    setType('Room');
    setShowRoomForm(true);
  };

  const openEditForm = (room: Room) => {
    setEditingRoomId(room.id);
    setName(room.name);
    setBuildingId(room.buildingId);
    setFloor(room.floor);
    setType(room.type);
    setShowRoomForm(true);
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const targetBuilding = buildings.find((b) => b.id === buildingId) || buildings[0];
    const existingRoom = editingRoomId
      ? rooms.find((r) => r.id === editingRoomId)
      : undefined;
    const image =
      type === 'Laboratory'
        ? CAMPUS_IMAGES.computerLab
        : type === 'Office'
        ? CAMPUS_IMAGES.officeInterior
        : targetBuilding.image;

    const roomPayload: Room = {
      id: editingRoomId || `room-${Date.now()}`,
      name: name.trim(),
      code: existingRoom?.code || `${targetBuilding.code}-NEW`,
      building: targetBuilding.name,
      buildingId: targetBuilding.id,
      floor,
      type,
      capacity: existingRoom?.capacity || 35,
      directions:
        existingRoom?.directions ||
        `Enter ${targetBuilding.name} and proceed to ${floor} to locate ${name.trim()}.`,
      landmarks: existingRoom?.landmarks || `${targetBuilding.name} ${floor}`,
      facilities: existingRoom?.facilities || ['Whiteboard', 'Campus Wi-Fi'],
      image,
      isAccessible: floor === '1st Floor',
    };

    if (editingRoomId) {
      onUpdateRoom(roomPayload);
    } else {
      onAddRoom(roomPayload);
    }
    setShowRoomForm(false);
    setEditingRoomId(null);
  };

  return (
    <div className="pb-24">
      {/* Header Banner */}
      <div className="relative bg-[#080B74] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 md:py-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <CsuSeal className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-md" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#FACC15]">
                Administrator Workspace
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white truncate">
                {displayName}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-200">
                Manage and verify campus directory rooms.
              </p>
            </div>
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

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 space-y-6">
        {/* Admin Session Controls */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-[#080B74] text-[#FACC15]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Campus Admin Mode Active
              </h2>
              <p className="text-xs text-slate-500">
                {rooms.length} indexed rooms in campus directory
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onSwitchToGuest}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              Switch to Guest
            </button>
            <button
              type="button"
              onClick={onLogoutToWelcome}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:text-rose-700 hover:border-rose-200 hover:bg-rose-50 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Exit</span>
            </button>
          </div>
        </div>

        {/* Admin Management Console */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#080B74]">
                Admin Directory Management
              </h2>
              <p className="text-xs text-slate-500">
                Add, update, or remove rooms in the campus directory ({rooms.length}).
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateForm}
              className="min-h-[38px] px-3.5 py-2 rounded-xl bg-[#080B74] text-white text-xs font-semibold hover:bg-[#050859] inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Room</span>
            </button>
          </div>

          {showRoomForm && (
            <form
              onSubmit={handleSaveRoom}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#080B74]">
                  {editingRoomId ? 'Edit Room Entry' : 'Add New Campus Room'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowRoomForm(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Room Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. CLAB 3"
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#080B74]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Building
                  </label>
                  <select
                    value={buildingId}
                    onChange={(e) => setBuildingId(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#080B74]"
                  >
                    {buildings.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Floor
                  </label>
                  <select
                    value={floor}
                    onChange={(e) => setFloor(e.target.value as FloorLevel)}
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#080B74]"
                  >
                    {FLOORS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Type
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as RoomType)}
                    className="w-full h-10 px-3 rounded-lg bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#080B74]"
                  >
                    {TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowRoomForm(false)}
                  className="min-h-[38px] px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[38px] px-5 py-2 rounded-lg bg-[#080B74] text-white text-xs font-semibold hover:bg-[#050859] cursor-pointer"
                >
                  {editingRoomId ? 'Save Changes' : 'Create Room'}
                </button>
              </div>
            </form>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 pr-4 font-semibold">Room</th>
                  <th className="py-2.5 pr-4 font-semibold">Building</th>
                  <th className="py-2.5 pr-4 font-semibold">Floor</th>
                  <th className="py-2.5 pr-4 font-semibold">Type</th>
                  <th className="py-2.5 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rooms.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="py-2.5 pr-4">
                      <span className="font-bold text-[#080B74]">{r.name}</span>
                      <span className="ml-2 text-xs font-mono text-slate-400">
                        {r.code}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-slate-700">{r.building}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{r.floor}</td>
                    <td className="py-2.5 pr-4 text-slate-600">{r.type}</td>
                    <td className="py-2.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEditForm(r)}
                        aria-label={`Edit ${r.name}`}
                        className="inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg text-slate-500 hover:text-[#080B74] hover:bg-slate-100 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRoom(r.id)}
                        aria-label={`Delete ${r.name}`}
                        className="inline-flex items-center justify-center min-h-[34px] min-w-[34px] rounded-lg text-slate-500 hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
