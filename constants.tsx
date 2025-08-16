import React from 'react';
import { GroupType, Interest, Budget, Transport } from './types';

export const GROUP_TYPE_OPTIONS: { value: GroupType, label: string, icon: React.ReactNode }[] = [
  { value: 'solo', label: 'Solo', icon: <i className="fa-solid fa-user"></i> },
  { value: 'couple', label: 'Couple', icon: <i className="fa-solid fa-user-group"></i> },
  { value: 'family', label: 'Family', icon: <i className="fa-solid fa-users"></i> },
  { value: 'friends', label: 'Friends', icon: <i className="fa-solid fa-people-group"></i> },
];

export const INTEREST_OPTIONS: { value: Interest, label: string, icon: React.ReactNode }[] = [
  { value: 'nature', label: 'Nature', icon: <i className="fa-solid fa-tree"></i> },
  { value: 'adventure', label: 'Adventure', icon: <i className="fa-solid fa-person-hiking"></i> },
  { value: 'history', label: 'History', icon: <i className="fa-solid fa-landmark"></i> },
  { value: 'nightlife', label: 'Nightlife', icon: <i className="fa-solid fa-martini-glass"></i> },
  { value: 'relaxation', label: 'Relaxation', icon: <i className="fa-solid fa-bed"></i> },
  { value: 'shopping', label: 'Shopping', icon: <i className="fa-solid fa-bag-shopping"></i> },
  { value: 'food', label: 'Food', icon: <i className="fa-solid fa-utensils"></i> },
];

export const BUDGET_OPTIONS: { value: Budget, label: string, icon: React.ReactNode }[] = [
  { value: 'low', label: 'Budget', icon: <i className="fa-solid fa-dollar-sign"></i> },
  { value: 'medium', label: 'Balanced', icon: <><i className="fa-solid fa-dollar-sign"></i><i className="fa-solid fa-dollar-sign"></i></> },
  { value: 'luxury', label: 'Luxury', icon: <><i className="fa-solid fa-dollar-sign"></i><i className="fa-solid fa-dollar-sign"></i><i className="fa-solid fa-dollar-sign"></i></> },
];

export const TRANSPORT_OPTIONS: { value: Transport, label: string, icon: React.ReactNode }[] = [
  { value: 'walk', label: 'Walking', icon: <i className="fa-solid fa-person-walking"></i> },
  { value: 'public', label: 'Public', icon: <i className="fa-solid fa-bus"></i> },
  { value: 'car', label: 'Car', icon: <i className="fa-solid fa-car"></i> },
];

export const LocationPinIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 11.5A2.5 2.5 0 0 1 9.5 9A2.5 2.5 0 0 1 12 6.5A2.5 2.5 0 0 1 14.5 9a2.5 2.5 0 0 1-2.5 2.5M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Z" />
  </svg>
);
