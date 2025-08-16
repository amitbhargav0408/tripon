import React from 'react';
import { useState, useCallback } from 'react';
import { TripPreferences, Interest } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { INTEREST_OPTIONS, BUDGET_OPTIONS, TRANSPORT_OPTIONS, GROUP_TYPE_OPTIONS, LocationPinIcon } from '../constants';

interface TripPlannerProps {
  initialPrefs: TripPreferences;
  onSubmit: (preferences: TripPreferences) => void;
  error?: string | null;
}

const TripPlanner: React.FC<TripPlannerProps> = ({ initialPrefs, onSubmit, error }) => {
  const [prefs, setPrefs] = useState<TripPreferences>(initialPrefs);

  const handleInterestToggle = useCallback((interest: Interest) => {
    setPrefs(currentPrefs => {
      const newInterests = currentPrefs.interests.includes(interest)
        ? currentPrefs.interests.filter(i => i !== interest)
        : [...currentPrefs.interests, interest];
      return { ...currentPrefs, interests: newInterests };
    });
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(prefs);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
       <header className="bg-white shadow-sm p-4">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 tracking-wider">
            Trips<span className="text-green-500">ON</span>
          </h1>
        </div>
      </header>
    <div className="container mx-auto p-4 md:p-8 flex-grow">
      <Card className="max-w-4xl mx-auto p-6 md:p-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Craft Your Perfect Adventure</h2>
          <p className="text-gray-600">Tell us your travel style, and we'll build a personalized itinerary just for you.</p>
        </div>

        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <Input 
                id="destination" 
                value={prefs.destination} 
                onChange={(e) => setPrefs({...prefs, destination: e.target.value})}
                icon={<LocationPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />}
                className="pl-10"
              />
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">Trip Duration (days)</label>
              <Input id="duration" type="number" min="1" max="30" value={prefs.duration} onChange={(e) => setPrefs({...prefs, duration: parseInt(e.target.value, 10)})} />
            </div>
          </div>

          <PlannerSection title="Who's traveling?">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {GROUP_TYPE_OPTIONS.map(({value, label, icon}) => (
                <OptionButton key={value} icon={icon} label={label} selected={prefs.groupType === value} onClick={() => setPrefs({...prefs, groupType: value})} />
              ))}
            </div>
          </PlannerSection>

          <PlannerSection title="What are your interests?">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {INTEREST_OPTIONS.map(({value, label, icon}) => (
                <OptionButton key={value} icon={icon} label={label} selected={prefs.interests.includes(value)} onClick={() => handleInterestToggle(value)} />
              ))}
            </div>
          </PlannerSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <PlannerSection title="Budget">
              <div className="grid grid-cols-3 gap-4">
                {BUDGET_OPTIONS.map(({value, label, icon}) => (
                  <OptionButton key={value} icon={icon} label={label} selected={prefs.budget === value} onClick={() => setPrefs({...prefs, budget: value})} />
                ))}
              </div>
            </PlannerSection>
             <PlannerSection title="Preferred Transport">
              <div className="grid grid-cols-3 gap-4">
                {TRANSPORT_OPTIONS.map(({value, label, icon}) => (
                  <OptionButton key={value} icon={icon} label={label} selected={prefs.transport === value} onClick={() => setPrefs({...prefs, transport: value})} />
                ))}
              </div>
            </PlannerSection>
          </div>
          
          <div className="text-center pt-6">
            <Button type="submit" size="xl" className="w-full md:w-1/2">
                <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
                Generate My Itinerary
            </Button>
          </div>

        </form>
      </Card>
    </div>
    </div>
  );
};

const PlannerSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
        {children}
    </div>
);

const OptionButton: React.FC<{icon: React.ReactNode, label: string, selected: boolean, onClick: () => void}> = ({ icon, label, selected, onClick }) => (
    <button type="button" onClick={onClick} className={`text-center p-4 border-2 rounded-lg transition-all duration-200 ${selected ? 'bg-green-100 border-green-500 text-green-700 shadow-md' : 'bg-white border-gray-200 hover:border-green-400 hover:shadow-sm'}`}>
        <div className="text-3xl mb-2">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
    </button>
);


export default TripPlanner;
