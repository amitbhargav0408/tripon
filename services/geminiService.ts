import { GoogleGenAI, Type } from "@google/genai";
import { TripPreferences, Itinerary } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const itinerarySchema = {
    type: Type.OBJECT,
    properties: {
        destination: { type: Type.STRING },
        duration_days: { type: Type.INTEGER },
        trip_type: { type: Type.STRING, description: "A short, descriptive title for the trip type, e.g., 'Family Adventure' or 'Solo Cultural Journey'." },
        schedule: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: { type: Type.INTEGER },
                    theme: { type: Type.STRING, description: "A creative theme for the day, e.g., 'Historic Downtown Exploration' or 'Coastal Scenery & Relaxation'." },
                    activities: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING },
                                description: { type: Type.STRING },
                                duration_minutes: { type: Type.INTEGER, description: "Estimated time to spend at the activity in minutes." },
                                entry_fee: { type: Type.STRING, description: "Estimated entry fee, e.g., '$20 USD' or 'Free'." },
                                rating: { type: Type.NUMBER, description: "A rating out of 5." },
                                coordinates: {
                                    type: Type.OBJECT,
                                    properties: {
                                        latitude: { type: Type.NUMBER },
                                        longitude: { type: Type.NUMBER }
                                    },
                                    required: ["latitude", "longitude"]
                                },
                                travel_time_from_previous_minutes: { type: Type.INTEGER, description: "Estimated travel time from the previous activity in minutes. 0 for the first activity of the day."}
                            },
                             required: ["name", "description", "duration_minutes", "entry_fee", "rating", "coordinates", "travel_time_from_previous_minutes"]
                        }
                    }
                },
                required: ["day", "theme", "activities"]
            }
        }
    },
    required: ["destination", "duration_days", "trip_type", "schedule"]
};

export const generateItinerary = async (prefs: TripPreferences): Promise<Itinerary> => {
  const prompt = `
    Generate a travel itinerary based on these preferences:
    - Destination: ${prefs.destination}
    - Duration: ${prefs.duration} days
    - Traveler Type: ${prefs.groupType}
    - Interests: ${prefs.interests.join(', ')}
    - Budget: ${prefs.budget}
    - Preferred Transport: ${prefs.transport}

    Create a detailed day-by-day plan with 3 to 5 activities per day. 
    For each activity, provide its name, a short description, estimated duration in minutes, entry fee (if any, otherwise 'Free'), a rating out of 5, and its GPS coordinates (latitude and longitude).
    Crucially, also provide the estimated travel time in minutes from the previous activity to the current one using the preferred transport method. The first activity of each day should have a travel time of 0.
    The response must be a single JSON object that strictly follows the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: itinerarySchema
        }
    });

    const jsonText = response.text.trim();
    const itineraryData = JSON.parse(jsonText);
    
    // Basic validation
    if (!itineraryData.schedule || !Array.isArray(itineraryData.schedule)) {
        throw new Error("Invalid itinerary format received from API.");
    }

    return itineraryData as Itinerary;
  } catch (error) {
      console.error("Error generating itinerary with Gemini:", error);
      throw new Error("Failed to generate itinerary. The AI model might be busy or the request could not be processed.");
  }
};
