import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar as CalendarIcon, Star, Clock, MapPin } from 'lucide-react';
import { mockIslamicEvents, mockPrayerTimes } from '../mock/data';

const IslamicCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [islamicDate, setIslamicDate] = useState('15 Rajab 1446');
  const [selectedCity, setSelectedCity] = useState('Mecca');
  const [upcomingEvents, setUpcomingEvents] = useState([]);

  const islamicMonths = [
    'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
    'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Sha\'ban',
    'Ramadan', 'Shawwal', 'Dhu al-Qi\'dah', 'Dhu al-Hijjah'
  ];

  useEffect(() => {
    // Get upcoming events (mock)
    const today = new Date();
    const upcoming = mockIslamicEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate >= today;
    }).slice(0, 4);
    setUpcomingEvents(upcoming);
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Islamic Calendar</h1>
          <p className="text-lg text-orange-600 mb-6">
            Track Islamic dates, events, and prayer times
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Calendar */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Date Display */}
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardContent className="p-8 text-center">
                <div className="mb-4">
                  <CalendarIcon className="w-12 h-12 mx-auto mb-4 text-orange-100" />
                  <h2 className="text-3xl font-bold mb-2">{islamicDate}</h2>
                  <p className="text-orange-100 text-lg">
                    {currentDate.toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                <Badge className="bg-white/20 text-white border-white/30">
                  1446 AH (Anno Hegirae)
                </Badge>
              </CardContent>
            </Card>

            {/* Islamic Months Grid */}
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900">Islamic Months</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {islamicMonths.map((month, index) => (
                    <div
                      key={month}
                      className={`p-3 rounded-lg text-center transition-all duration-200 hover:shadow-md cursor-pointer ${
                        month === 'Rajab' 
                          ? 'bg-gradient-to-br from-orange-400 to-amber-400 text-white shadow-lg' 
                          : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                      }`}
                    >
                      <div className="font-semibold text-sm mb-1">{index + 1}</div>
                      <div className="text-xs">{month}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <Star className="w-5 h-5" />
                  <span>Upcoming Islamic Events 2025</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <CalendarIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-orange-900 mb-1">{event.event}</h4>
                        <p className="text-orange-600 text-sm mb-2">{event.description}</p>
                        <Badge variant="outline" className="border-orange-300 text-orange-700">
                          {formatDate(event.date)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Prayer Times */}
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>Today's Prayers</span>
                </CardTitle>
                <div className="flex items-center space-x-2 text-sm text-orange-600">
                  <MapPin className="w-4 h-4" />
                  <span>{selectedCity}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(mockPrayerTimes[selectedCity] || mockPrayerTimes['Mecca']).map(([prayer, time]) => (
                    <div key={prayer} className="flex justify-between items-center p-3 rounded-lg bg-orange-50">
                      <span className="font-medium text-orange-900 capitalize">{prayer}</span>
                      <Badge variant="outline" className="border-orange-300 text-orange-700">
                        {time}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Button 
                    variant="secondary" 
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    View Full Calendar
                  </Button>
                  <Button 
                    variant="secondary" 
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    Set Event Reminders
                  </Button>
                  <Button 
                    variant="secondary" 
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    Download Calendar
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Islamic Quote */}
            <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
              <CardContent className="p-6 text-center">
                <Star className="w-8 h-8 text-orange-500 mx-auto mb-4" />
                <blockquote className="text-orange-700 italic mb-4">
                  "And it is He who created the night and the day and the sun and the moon; 
                  all [heavenly bodies] in an orbit are swimming."
                </blockquote>
                <cite className="text-orange-600 text-sm">- Quran 21:33</cite>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Calendar Converter */}
        <div className="mt-12">
          <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-900 text-center">Date Converter</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="text-center">
                  <h4 className="font-semibold text-orange-900 mb-4">Gregorian Calendar</h4>
                  <div className="bg-orange-50 rounded-lg p-6">
                    <div className="text-2xl font-bold text-orange-700 mb-2">
                      January 17, 2025
                    </div>
                    <p className="text-orange-600">Friday</p>
                  </div>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-orange-900 mb-4">Islamic Calendar</h4>
                  <div className="bg-gradient-to-br from-orange-400 to-amber-400 text-white rounded-lg p-6">
                    <div className="text-2xl font-bold mb-2">
                      15 Rajab 1446
                    </div>
                    <p className="text-orange-100">Jumu'ah</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default IslamicCalendar;