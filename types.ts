export interface Location {
  latitude: number;
  longitude: number;
}

export interface POI {
  id: string;
  name: string;
  description: string;
  category: 'academic' | 'facility' | 'landmark' | 'recreation';
  distance?: number; // In meters, calculated dynamically
  heading?: number; // Approximate heading from center of campus (0-360)
}

export interface CampusEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  locationName: string; // Should match a POI name if possible
  description: string;
}

export interface IndoorStep {
  instruction: string;
  direction: 'straight' | 'left' | 'right' | 'uturn' | 'arrive' | 'stairs_up' | 'stairs_down';
}

export enum AppView {
  AR = 'AR',
  MAP = 'MAP',
  EVENTS = 'EVENTS',
  ADMIN = 'ADMIN',
  LOGIN = 'LOGIN'
}

export interface GeminiResponse {
  text: string;
  relatedTopics?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}