import React from 'react';
import { useState } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { LocationPinIcon } from '../constants';

interface LandingPageProps {
  onPlanTrip: (destination: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onPlanTrip }) => {
  const [destination, setDestination] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      onPlanTrip(destination.trim());
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <header className="absolute top-0 left-0 right-0 z-10 p-6">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white tracking-wider">
            Trips<span className="text-green-300">ON</span>
          </h1>
          <Button variant="primary" size="lg">Login</Button>
        </div>
      </header>

      <div
        className="flex-grow flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1600/1200?image=1060')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
        <div className="relative z-10 text-center text-white p-4">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Discover and Enjoy Your new
          </h2>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 drop-shadow-lg">
            <span className="text-green-300">Places</span> and <span className="text-green-300">Experiences</span>
          </h2>
          <p className="text-xl mb-10 drop-shadow">
            Lets plan your trip
          </p>
          <Card className="max-w-3xl mx-auto p-4 bg-white/90 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center gap-4">
              <div className="relative w-full">
                <Input
                  id="destination"
                  type="text"
                  placeholder="Enter your destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="pl-10 text-lg"
                  icon={<LocationPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />}
                />
              </div>
              <Button type="submit" className="w-full md:w-auto" size="xl">
                Start Trip
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
