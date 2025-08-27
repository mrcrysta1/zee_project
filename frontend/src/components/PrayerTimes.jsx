import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Clock, MapPin, Sunrise, Sun, CloudRain } from 'lucide-react';
import { mockPrayerTimes } from '../mock/data';

const PrayerTimes = () => {
  const [selectedCity, setSelectedCity] = useState('New York');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextPrayer, setNextPrayer] = useState('');

  const cities = Object.keys(mockPrayerTimes);
  
  const prayerNames = {
    fajr: 'Fajr',
    sunrise: 'Sunrise',
    dhuhr: 'Dhuhr',
    asr: 'Asr',
    maghrib: 'Maghrib',
    isha: 'Isha'
  };

  const prayerIcons = {
    fajr: Clock,
    sunrise: Sunrise,
    dhuhr: Sun,
    asr: Sun,
    maghrib: CloudRain,
    isha: Clock
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const findNextPrayer = () => {
      const now = currentTime;
      const currentTimeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const times = mockPrayerTimes[selectedCity];
      const prayerOrder = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
      
      for (let prayer of prayerOrder) {
        if (currentTimeStr < times[prayer]) {
          setNextPrayer(prayer);
          return;
        }
      }
      setNextPrayer('fajr'); // Next day's Fajr
    };

    findNextPrayer();
  }, [selectedCity, currentTime]);

  const formatTime = (time) => {
    const [hours, minutes] = time.split(':');
    const hour12 = ((parseInt(hours) + 11) % 12) + 1;
    const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes} ${ampm}`;
  };

  const isNextPrayer = (prayer) => prayer === nextPrayer;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Prayer Times</h1>
          <p className="text-lg text-orange-600 mb-6">
            Accurate prayer times for cities around the world
          </p>
          
          {/* City Selection */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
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

          {/* Current Time */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-2xl p-6 max-w-md mx-auto shadow-xl">
            <div className="flex items-center justify-center space-x-2 mb-2">
              <Clock className="w-6 h-6" />
              <span className="text-lg font-medium">Current Time</span>
            </div>
            <div className="text-3xl font-bold">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
            <div className="text-orange-100 mt-2">
              {currentTime.toLocaleDateString([], { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        {/* Prayer Times Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(mockPrayerTimes[selectedCity]).map(([prayer, time]) => {
            const Icon = prayerIcons[prayer] || Clock;
            const isNext = isNextPrayer(prayer);
            
            return (
              <Card 
                key={prayer} 
                className={`transition-all duration-300 transform hover:scale-105 ${
                  isNext 
                    ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-2xl border-0' 
                    : 'bg-white/70 backdrop-blur-sm border-orange-200 hover:shadow-xl'
                }`}
              >
                <CardHeader className="text-center pb-2">
                  <div className="flex items-center justify-center mb-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isNext ? 'bg-white/20' : 'bg-gradient-to-br from-orange-400 to-amber-400'
                    }`}>
                      <Icon className={`w-6 h-6 ${isNext ? 'text-white' : 'text-white'}`} />
                    </div>
                  </div>
                  <CardTitle className={`text-xl ${
                    isNext ? 'text-white' : 'text-orange-900'
                  }`}>
                    {prayerNames[prayer]}
                  </CardTitle>
                  {isNext && (
                    <Badge className="bg-white/20 text-white border-white/30">
                      Next Prayer
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="text-center">
                  <div className={`text-3xl font-bold mb-2 ${
                    isNext ? 'text-white' : 'text-orange-700'
                  }`}>
                    {formatTime(time)}
                  </div>
                  <div className={`text-sm ${
                    isNext ? 'text-orange-100' : 'text-orange-500'
                  }`}>
                    {time} (24h)
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Islamic Date Info */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-orange-900 mb-4">
                Today's Islamic Date
              </h3>
              <div className="text-lg text-orange-700 mb-4">
                15 Rajab 1446 AH
              </div>
              <p className="text-orange-600 max-w-2xl mx-auto">
                "And it is He who created the night and the day and the sun and the moon; 
                all [heavenly bodies] in an orbit are swimming." - Quran 21:33
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PrayerTimes;