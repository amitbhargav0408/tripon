import React from 'react';
import { useState } from 'react';
import { Itinerary, DayPlan, Activity } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Tabs, Tab } from './ui/Tabs';
import MapView from './MapView';

interface ItineraryViewProps {
  itinerary: Itinerary;
  onNewTrip: () => void;
  onAdjust: () => void;
}

const ItineraryView: React.FC<ItineraryViewProps> = ({ itinerary, onNewTrip, onAdjust }) => {
  const [activeDay, setActiveDay] = useState<number>(1);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const selectedDayPlan = itinerary.schedule.find(d => d.day === activeDay);

  const handleDayHeaderClick = (dayNumber: number) => {
    setExpandedDay(expandedDay === dayNumber ? null : dayNumber);
  };

  return (
    <>
    <header className="bg-white shadow-sm p-4 sticky top-0 z-20">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800 tracking-wider">
            Trips<span className="text-green-500">ON</span>
          </h1>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={onAdjust}>Adjust Plan</Button>
            <Button variant="primary" onClick={onNewTrip}>Start New Trip</Button>
          </div>
        </div>
    </header>
    <div className="container mx-auto p-4 md:p-8">
      <TripSummaryCard 
        destination={itinerary.destination} 
        days={itinerary.duration_days} 
        tripType={itinerary.trip_type} 
      />

      <div className="mt-8">
        <Tabs>
          <Tab title="Itinerary" icon={<i className="fa-solid fa-route mr-2"></i>} isActive={true} />
          <Tab title="Flights" icon={<i className="fa-solid fa-plane-departure mr-2"></i>} />
          <Tab title="Hotels" icon={<i className="fa-solid fa-hotel mr-2"></i>} />
        </Tabs>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {itinerary.schedule.map(dayPlan => (
            <DayAccordion 
              key={dayPlan.day} 
              dayPlan={dayPlan} 
              isExpanded={expandedDay === dayPlan.day}
              onHeaderClick={handleDayHeaderClick}
              onActivityHover={(activity) => { /* For future map hover effect */ }}
            />
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h3 className="text-xl font-bold mb-4">Route for Day {activeDay}</h3>
             <MapView activities={selectedDayPlan?.activities || []} />
            <div className="mt-6 flex justify-between gap-4">
                <Button variant="secondary" className="w-full"><i className="fa-solid fa-share-nodes mr-2"></i> Share</Button>
                <Button variant="secondary" className="w-full"><i className="fa-solid fa-floppy-disk mr-2"></i> Save</Button>
                <Button variant="secondary" className="w-full"><i className="fa-solid fa-lock mr-2"></i> Private</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

const TripSummaryCard: React.FC<{ destination: string, days: number, tripType: string }> = ({ destination, days, tripType }) => (
    <Card className="bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 rounded-xl shadow-lg">
        <div className="flex justify-between items-center">
            <div>
                <p className="text-sm opacity-80 uppercase tracking-wider">Your trip to</p>
                <h2 className="text-4xl font-extrabold">{destination}</h2>
            </div>
            <div className="text-right">
                <p className="text-lg font-semibold">{days} Days</p>
                <p className="text-sm opacity-80 capitalize">{tripType}</p>
            </div>
        </div>
    </Card>
);


const DayAccordion: React.FC<{ dayPlan: DayPlan; isExpanded: boolean; onHeaderClick: (day: number) => void, onActivityHover: (activity: Activity) => void }> = ({ dayPlan, isExpanded, onHeaderClick, onActivityHover }) => (
    <Card className="overflow-hidden">
        <button onClick={() => onHeaderClick(dayPlan.day)} className="w-full text-left p-5 bg-gray-100 hover:bg-gray-200 transition-colors duration-200 flex justify-between items-center">
            <div>
                <h3 className="text-xl font-bold text-green-700">Day {dayPlan.day}</h3>
                <p className="text-gray-600">{dayPlan.theme}</p>
            </div>
            <i className={`fa-solid fa-chevron-down text-gray-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}></i>
        </button>
        <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-1 divide-y divide-gray-100">
                {dayPlan.activities.map((activity, index) => (
                    <ActivityItem key={index} activity={activity} onHover={() => onActivityHover(activity)} isFirst={index === 0}/>
                ))}
            </div>
        </div>
    </Card>
);

const ActivityItem: React.FC<{ activity: Activity, onHover: () => void, isFirst: boolean }> = ({ activity, onHover, isFirst }) => (
    <div className="p-4 hover:bg-green-50" onMouseEnter={onHover}>
        {!isFirst && (
            <div className="flex items-center text-sm text-gray-500 mb-2 pl-12">
                <i className="fa-solid fa-arrow-down-long mr-2 text-green-500"></i>
                <span>{activity.travel_time_from_previous_minutes} min travel</span>
            </div>
        )}
        <div className="flex items-start gap-4">
            <div className="flex flex-col items-center">
                <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-lg"><i className="fa-solid fa-location-dot"></i></div>
            </div>
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold">{activity.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                            <span><i className="fa-solid fa-clock mr-1 text-green-600"></i> {activity.duration_minutes} min</span>
                            <span><i className="fa-solid fa-star mr-1 text-yellow-500"></i> {activity.rating} / 5</span>
                            <span><i className="fa-solid fa-tags mr-1 text-gray-400"></i> {activity.entry_fee}</span>
                        </div>
                    </div>
                     <div className="flex items-center gap-2 text-gray-500">
                        <button className="p-2 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"><i className="fa-solid fa-pencil"></i></button>
                        <button className="p-2 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"><i className="fa-solid fa-arrows-rotate"></i></button>
                        <button className="p-2 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center"><i className="fa-solid fa-trash"></i></button>
                    </div>
                </div>
                <p className="text-gray-600 mt-2 text-sm">{activity.description}</p>
            </div>
        </div>
    </div>
);

export default ItineraryView;
