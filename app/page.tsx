'use client'; 

import React, { useState } from 'react';
import Link from 'next/link';


interface WeatherData {
  name: string;
  coord: {
    lon: number;
    lat: number;
  }
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
    temp_min: number;
    temp_max: number;
  };
  weather: { 
    description: string;
    icon: string;
  }[];
  wind: { 
    speed: number;
    deg: number;
  };
  sys: { 
    country: string;
    sunrise: number;
    sunset: number;
  };
  clouds: {
    all?: number;
  };
}

const GithubIcon = ({ className }: { className?: string }) => (
   <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" 
     className={className}  viewBox="0 0 640 640"><path d="M237.9 461.4C237.9 463.4 235.6 465 232.7 465C229.4 465.3 227.1 463.7 227.1 461.4C227.1 459.4 229.4 457.8 232.3 457.8C235.3 457.5 237.9 459.1 237.9 461.4zM206.8 456.9C206.1 458.9 208.1 461.2 211.1 461.8C213.7 462.8 216.7 461.8 217.3 459.8C217.9 457.8 216 455.5 213 454.6C210.4 453.9 207.5 454.9 206.8 456.9zM251 455.2C248.1 455.9 246.1 457.8 246.4 460.1C246.7 462.1 249.3 463.4 252.3 462.7C255.2 462 257.2 460.1 256.9 458.1C256.6 456.2 253.9 454.9 251 455.2zM316.8 72C178.1 72 72 177.3 72 316C72 426.9 141.8 521.8 241.5 555.2C254.3 557.5 258.8 549.6 258.8 543.1C258.8 536.9 258.5 502.7 258.5 481.7C258.5 481.7 188.5 496.7 173.8 451.9C173.8 451.9 162.4 422.8 146 415.3C146 415.3 123.1 399.6 147.6 399.9C147.6 399.9 172.5 401.9 186.2 425.7C208.1 464.3 244.8 453.2 259.1 446.6C261.4 430.6 267.9 419.5 275.1 412.9C219.2 406.7 162.8 398.6 162.8 302.4C162.8 274.9 170.4 261.1 186.4 243.5C183.8 237 175.3 210.2 189 175.6C209.9 169.1 258 202.6 258 202.6C278 197 299.5 194.1 320.8 194.1C342.1 194.1 363.6 197 383.6 202.6C383.6 202.6 431.7 169 452.6 175.6C466.3 210.3 457.8 237 455.2 243.5C471.2 261.2 481 275 481 302.4C481 398.9 422.1 406.6 366.2 412.9C375.4 420.8 383.2 435.8 383.2 459.3C383.2 493 382.9 534.7 382.9 542.9C382.9 549.4 387.5 557.3 400.2 555C500.2 521.8 568 426.9 568 316C568 177.3 455.5 72 316.8 72zM169.2 416.9C167.9 417.9 168.2 420.2 169.9 422.1C171.5 423.7 173.8 424.4 175.1 423.1C176.4 422.1 176.1 419.8 174.4 417.9C172.8 416.3 170.5 415.6 169.2 416.9zM158.4 408.8C157.7 410.1 158.7 411.7 160.7 412.7C162.3 413.7 164.3 413.4 165 412C165.7 410.7 164.7 409.1 162.7 408.1C160.7 407.5 159.1 407.8 158.4 408.8zM190.8 444.4C189.2 445.7 189.8 448.7 192.1 450.6C194.4 452.9 197.3 453.2 198.6 451.6C199.9 450.3 199.3 447.3 197.3 445.4C195.1 443.1 192.1 442.8 190.8 444.4zM179.4 429.7C177.8 430.7 177.8 433.3 179.4 435.6C181 437.9 183.7 438.9 185 437.9C186.6 436.6 186.6 434 185 431.7C183.6 429.4 181 428.4 179.4 429.7z"/></svg>
)
export default function WeatherPage() {
  const [pincode, setPincode] = useState<string>('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchWeather = async () => {
    setIsLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch('/api/weather', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pincode: pincode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to fetch weather');
      setWeather(data.data);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError(String(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-50">
      <div className="w-full max-w-2xl shadow-2xl border-2 border-gray-300 p-8 m-4 rounded-lg bg-white">
        
        <div className="text-center mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-800">
            Weather Application
          </h1>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <input 
            type="text" 
            placeholder="Enter pincode" 
            className="w-full sm:w-auto grow border-2 p-3 border-b-blue-950 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            disabled={isLoading}
          />
          <button 
            className="w-full sm:w-auto text-white bg-blue-600 p-3 px-6 rounded-md font-semibold hover:bg-blue-700 transition duration-200 disabled:bg-gray-400"
            onClick={handleFetchWeather}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Get Weather'}
          </button>
        </div>


        {error && (
          <div className="mt-6 p-4 bg-red-100 text-red-700 rounded-lg text-center font-medium">
            Error: {error}
          </div>
        )}

        {weather && (
          <div className="mt-6 w-full p-6 bg-blue-50 border border-blue-200 rounded-lg shadow-inner">
            
            <div className="text-center border-b border-blue-200 pb-4">
              <h3 className="text-3xl font-bold text-gray-900">
                {weather.name}, {weather.sys.country}
              </h3>
              <p className="text-6xl font-extrabold text-blue-900 mt-2">
                {Math.round(weather.main.temp)}°C
              </p>
              <p className="text-xl text-gray-700 capitalize mt-1">
                {weather.weather[0].description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-4">
              
              {/* Feels Like */}
              <div className="text-sm">
                <span className="text-gray-500">Feels Like:</span>
                <p className="font-bold text-lg text-gray-800">{Math.round(weather.main.feels_like)}°C</p>
              </div>

              {/* Humidity */}
              <div className="text-sm">
                <span className="text-gray-500">Humidity:</span>
                <p className="font-bold text-lg text-gray-800">{weather.main.humidity}%</p>
              </div>

              {/* Wind Speed */}
              <div className="text-sm">
                <span className="text-gray-500">Wind Speed:</span>
                <p className="font-bold text-lg text-gray-800">{weather.wind.speed} m/s</p>
              </div>

              {/* Pressure */}
              <div className="text-sm">
                <span className="text-gray-500">Pressure:</span>
                <p className="font-bold text-lg text-gray-800">{weather.main.pressure} hPa</p>
              </div>
            </div>

            <div className="flex justify-between items-center border-t border-blue-200 pt-4 mt-4 text-sm">
              <div className="text-center">
                <span className="text-gray-500">Sunrise</span>
                <p className="font-bold text-gray-800">
                  {new Date(weather.sys.sunrise * 1000).toLocaleTimeString('en-IN', {hour: '2-digit', minute:'2-digit'})}
                </p>
              </div>
              <div className="text-center">
                <span className="text-gray-500">Sunset</span>
                <p className="font-bold text-gray-800">
                  {new Date(weather.sys.sunset * 1000).toLocaleTimeString('en-IN', {hour: '2-digit', minute:'2-digit'})}
                </p>
              </div>
            </div>
            
          </div>
        )}
        <p>Developed by <span className="font-semibold text-blue-500 mt-5"> <Link href="https://github.com/soumydip" target="_blank" rel="noopener noreferrer"><GithubIcon className="w-6 h-6 text-blue-950 mt-3 inline-block align-text-bottom mr-1" />Soumyadip Maity</Link></span></p>
      </div>
    </main>
  );
}
