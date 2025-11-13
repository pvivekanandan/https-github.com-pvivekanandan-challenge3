
import React, { useState } from 'react';

interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  icon: string;
}

const WeatherApp: React.FC = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchWeather = (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setIsLoading(true);
    setError(null);
    setWeather(null);

    // Simulate API call
    setTimeout(() => {
      if (city.toLowerCase() === 'error') {
        setError('Could not fetch weather for this city. Please try another.');
      } else {
        const mockData: WeatherData = {
          city: city.charAt(0).toUpperCase() + city.slice(1),
          temperature: Math.floor(Math.random() * 20) + 10,
          condition: ['Sunny', 'Cloudy', 'Rainy'][Math.floor(Math.random() * 3)],
          icon: ['☀️', '☁️', '🌧️'][Math.floor(Math.random() * 3)],
        };
        setWeather(mockData);
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleFetchWeather} className="bg-card p-6 rounded-lg border border-border shadow-lg">
        <h2 className="text-xl font-bold text-text-main mb-4">Check Weather</h2>
        <div className="flex space-x-2">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            className="flex-1 p-2 bg-background text-text-main rounded-md border border-gray-600 focus:ring-2 focus:ring-primary focus:border-transparent transition"
          />
          <button
            type="submit"
            disabled={isLoading || !city.trim()}
            className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-hover transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Get'}
          </button>
        </div>
      </form>

      <div className="mt-6">
        {isLoading && (
          <div className="text-center p-6 bg-card rounded-lg border border-border">
            <p className="text-text-secondary">Fetching weather data...</p>
          </div>
        )}
        {error && (
          <div className="text-center p-6 bg-red-900/50 text-red-300 rounded-lg border border-red-700">
            <p>{error}</p>
          </div>
        )}
        {weather && (
          <div className="bg-card p-8 rounded-lg border border-border shadow-2xl text-center animate-fade-in">
            <p className="text-5xl mb-4">{weather.icon}</p>
            <h3 className="text-3xl font-bold text-text-main">{weather.city}</h3>
            <p className="text-5xl font-light text-primary my-2">{weather.temperature}°C</p>
            <p className="text-text-secondary text-lg">{weather.condition}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
