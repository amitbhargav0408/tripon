import React from 'react';
import { useState } from 'react';
import LandingPage from './components/LandingPage';
import TripPlanner from './components/TripPlanner';
import ItineraryView from './components/ItineraryView';
import { TripPreferences, Itinerary } from './types';
import { generateItinerary } from './services/geminiService';
import LoadingSpinner from './components/LoadingSpinner';

type AppState = 'landing' | 'planning' | 'loading' | 'results';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [tripPreferences, setTripPreferences] = useState<TripPreferences | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePlanTrip = (destination: string) => {
    setTripPreferences({
      destination,
      duration: 5,
      groupType: 'solo',
      interests: ['history', 'nature'],
      budget: 'medium',
      transport: 'public'
    });
    setAppState('planning');
  };

  const handleStartPlanning = async (preferences: TripPreferences) => {
    setTripPreferences(preferences);
    setAppState('loading');
    setError(null);
    try {
      const result = await generateItinerary(preferences);
      setItinerary(result);
      setAppState('results');
    } catch (err) {
      console.error(err);
      setError('Sorry, we couldn\'t generate your itinerary. Please try again.');
      setAppState('planning');
    }
  };

  const handleBackToPlanning = () => {
    setItinerary(null);
    setError(null);
    setAppState('planning');
  }

  const handleStartNewTrip = () => {
    setAppState('landing');
    setItinerary(null);
    setTripPreferences(null);
    setError(null);
  }

  const renderContent = () => {
    switch (appState) {
      case 'planning':
        return <TripPlanner initialPrefs={tripPreferences!} onSubmit={handleStartPlanning} error={error} />;
      case 'loading':
        return <LoadingSpinner />;
      case 'results':
        return itinerary && <ItineraryView itinerary={itinerary} onNewTrip={handleStartNewTrip} onAdjust={handleBackToPlanning}/>;
      case 'landing':
      default:
        return <LandingPage onPlanTrip={handlePlanTrip} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans antialiased text-gray-800">
      {renderContent()}
    </div>
  );
};

export default App;
