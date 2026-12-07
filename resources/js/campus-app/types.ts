export type RoomType = 'Room' | 'Laboratory' | 'Office' | 'Lecture Hall' | 'Library';

export type FloorLevel = '1st Floor' | '2nd Floor' | '3rd Floor' | '4th Floor';

export type AppView = 'home' | 'find-room' | 'campus-map' | 'admin';

export type UserRole = 'guest' | 'admin';

export interface Building {
  id: string;
  code: string;
  name: string;
  shortName: string;
  description: string;
  floors: number;
  totalRooms: number;
  walkTimeFromGate: string;
  zone: 'Central Quadrangle' | 'Academic North' | 'Academic South' | 'Sports & Student Zone';
  mapX: number;
  mapY: number;
  mapWidth: number;
  mapHeight: number;
  routePoints?: string;
  color: string;
  image: string;
}

export interface Room {
  id: string;
  name: string;
  code: string;
  building: string;
  buildingId: string;
  floor: FloorLevel;
  type: RoomType;
  capacity: number;
  directions: string;
  landmarks: string;
  facilities: string[];
  image: string;
  isAccessible: boolean;
}

export interface ReportedIssue {
  id: string;
  roomId: string;
  roomName: string;
  building: string;
  category: 'Signage Missing' | 'Room Relocated' | 'Locked / Access' | 'Map Pin Offset';
  description: string;
  reportedBy: string;
  reportedAt: string;
  status: 'Open' | 'Resolved';
}

export interface CampusNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}
