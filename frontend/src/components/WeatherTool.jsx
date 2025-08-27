import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Cloud, Sun, CloudRain, Thermometer, Droplets, Wind, MapPin, RefreshCw } from 'lucide-react';
import { mockWeatherData } from '../mock/data';

const WeatherTool = () => {
  const [selectedCity, setSelectedCity] = useState('Mecca');
  const [weatherData, setWeatherData] = useState(mockWeatherData);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const cities = Object.keys(mockWeatherData);

  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'sunny':
      case 'clear':
      case 'hot':
        return Sun;
      case 'cloudy':
      case 'partly cloudy':
        return Cloud;
      case 'rainy':
      case 'humid':
        return CloudRain;
      default:
        return Sun;
    }
  };

  const getTemperatureColor = (temp) => {
    if (temp >= 35) return 'text-red-500';
    if (temp >= 25) return 'text-orange-500';
    if (temp >= 15) return 'text-yellow-500';
    return 'text-blue-500';
  };

  const refreshWeather = () => {
    // Simulate weather updates
    const updatedData = Object.keys(mockWeatherData).reduce((acc, city) => {
      acc[city] = {
        ...mockWeatherData[city],
        temperature: mockWeatherData[city].temperature + (Math.random() - 0.5) * 6,
        windSpeed: Math.max(0, mockWeatherData[city].windSpeed + (Math.random() - 0.5) * 10)
      };
      return acc;
    }, {});
    
    setWeatherData(updatedData);
    setLastUpdated(new Date());
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Islamic Cities Weather</h1>
          <p className="text-lg text-orange-600 mb-6">
            Weather updates for major Islamic cities worldwide
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Badge className="bg-orange-500/20 text-orange-700 border-orange-300">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
            <Button
              onClick={refreshWeather}
              size="sm"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* City Selection */}
        <div className="mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-orange-500" />
                  <span className="text-orange-700 font-medium">Select City:</span>
                </div>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-48 border-orange-300 focus:border-orange-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Weather - Featured City */}
        <div className="mb-8">
          <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold mb-2">{selectedCity}</h2>
                <div className="flex items-center justify-center space-x-4 mb-6">
                  {(() => {
                    const Icon = getWeatherIcon(weatherData[selectedCity]?.condition);
                    return <Icon className="w-16 h-16 text-orange-100" />;
                  })()}
                  <div>
                    <div className="text-6xl font-bold">
                      {Math.round(weatherData[selectedCity]?.temperature || 0)}°C
                    </div>
                    <div className="text-orange-100 text-lg">
                      {weatherData[selectedCity]?.condition}
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <Droplets className="w-8 h-8 mx-auto mb-2 text-orange-100" />
                    <div className="text-2xl font-semibold">{weatherData[selectedCity]?.humidity}%</div>
                    <div className="text-orange-100 text-sm">Humidity</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <Wind className="w-8 h-8 mx-auto mb-2 text-orange-100" />
                    <div className="text-2xl font-semibold">{Math.round(weatherData[selectedCity]?.windSpeed || 0)} km/h</div>
                    <div className="text-orange-100 text-sm">Wind Speed</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <Thermometer className="w-8 h-8 mx-auto mb-2 text-orange-100" />
                    <div className="text-2xl font-semibold">
                      {Math.round((weatherData[selectedCity]?.temperature || 0) * 9/5 + 32)}°F
                    </div>
                    <div className="text-orange-100 text-sm">Fahrenheit</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* All Cities Weather Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {cities.map((city) => {
            const weather = weatherData[city];
            const Icon = getWeatherIcon(weather.condition);
            
            return (
              <Card 
                key={city} 
                className={`transition-all duration-300 transform hover:scale-105 cursor-pointer ${
                  city === selectedCity 
                    ? 'bg-gradient-to-br from-orange-400 to-amber-400 text-white shadow-2xl border-0' 
                    : 'bg-white/70 backdrop-blur-sm border-orange-200 hover:shadow-xl'
                }`}
                onClick={() => setSelectedCity(city)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className={`text-lg ${city === selectedCity ? 'text-white' : 'text-orange-900'}`}>
                    {city}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`text-3xl font-bold ${city === selectedCity ? 'text-white' : getTemperatureColor(weather.temperature)}`}>
                      {Math.round(weather.temperature)}°C
                    </div>
                    <Icon className={`w-10 h-10 ${city === selectedCity ? 'text-orange-100' : 'text-orange-500'}`} />
                  </div>
                  
                  <div className={`text-sm mb-3 ${city === selectedCity ? 'text-orange-100' : 'text-orange-600'}`}>
                    {weather.condition}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={city === selectedCity ? 'text-orange-100' : 'text-orange-600'}>
                        Humidity:
                      </span>
                      <span className={`font-medium ${city === selectedCity ? 'text-white' : 'text-orange-700'}`}>
                        {weather.humidity}%
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className={city === selectedCity ? 'text-orange-100' : 'text-orange-600'}>
                        Wind:
                      </span>
                      <span className={`font-medium ${city === selectedCity ? 'text-white' : 'text-orange-700'}`}>
                        {Math.round(weather.windSpeed)} km/h
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Weather Tips */}
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-orange-900 mb-6 text-center">
              Weather & Islamic Practices
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <Sun className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h4 className="font-semibold text-orange-900 mb-3">Prayer Times</h4>
                <p className="text-orange-600 text-sm leading-relaxed">
                  Weather conditions can affect prayer times visibility. Clear skies help 
                  with Fajr and Maghrib timing observations.
                </p>
              </div>
              <div className="text-center">
                <Cloud className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h4 className="font-semibold text-orange-900 mb-3">Hajj & Umrah</h4>
                <p className="text-orange-600 text-sm leading-relaxed">
                  Weather in Mecca and Medina is crucial for pilgrims. Plan your 
                  pilgrimage considering seasonal temperatures.
                </p>
              </div>
              <div className="text-center">
                <CloudRain className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h4 className="font-semibold text-orange-900 mb-3">Outdoor Prayers</h4>
                <p className="text-orange-600 text-sm leading-relaxed">
                  Rain and wind conditions affect outdoor congregational prayers 
                  and Eid celebrations. Stay informed for better planning.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WeatherTool;