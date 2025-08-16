export type GroupType = 'solo' | 'couple' | 'family' | 'friends';
export type Interest = 'nature' | 'adventure' | 'history' | 'nightlife' | 'relaxation' | 'shopping' | 'food';
export type Budget = 'low' | 'medium' | 'luxury';
export type Transport = 'walk' | 'car' | 'public';

export interface TripPreferences {
  destination: string;
  duration: number;
  groupType: GroupType;
  interests: Interest[];
  budget: Budget;
  transport: Transport;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Activity {
  name: string;
  description: string;
  duration_minutes: number;
  entry_fee: string;
  rating: number;
  coordinates: Coordinates;
  travel_time_from_previous_minutes: number;
}

export interface DayPlan {
  day: number;
  theme: string;
  activities: Activity[];
}

export interface Itinerary {
  destination: string;
  duration_days: number;
  trip_type: string;
  schedule: DayPlan[];
}
