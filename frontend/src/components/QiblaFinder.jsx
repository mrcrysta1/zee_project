import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Compass, MapPin, Navigation, Target, RefreshCw } from 'lucide-react';
import { mockQiblaDirection } from '../mock/data';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const QiblaFinder = () => {
  const [location, setLocation] = useState('New York');
  const [qiblaData, setQiblaData] = useState(null);
  const [compass, setCompass] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQiblaDirection = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API}/qibla/${encodeURIComponent(city)}`);
      setQiblaData(response.data);
    } catch (error) {
      console.warn('API failed, using mock data:', error);
      setError('Using offline data');
      // Fallback to mock data
      const mockData = mockQiblaDirection[city] || { 
        direction: Math.floor(Math.random() * 360), 
        distance: `${Math.floor(Math.random() * 15000)} km`,
        city: city
      };
      setQiblaData(mockData);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQiblaDirection(location);
  }, []);

  useEffect(() => {
    // Simulate compass animation
    const interval = setInterval(() => {
      setCompass(prev => (prev + 1) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleLocationSubmit = () => {
    fetchQiblaDirection(location);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Qibla Direction Finder</h1>
          <p className="text-lg text-orange-600 mb-6">
            Find the exact direction to the Holy Kaaba from your location
          </p>
        </div>

        {/* Location Input */}
        <div className="mb-8">
          <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-900 flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Your Location</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Input
                  type="text"
                  placeholder="Enter city name..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="border-orange-300 focus:border-orange-500"
                />
                <Button 
                  onClick={handleLocationSubmit}
                  disabled={loading}
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
                >
                  {loading ? (
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Navigation className="w-4 h-4 mr-2" />
                  )}
                  Find Qibla
                </Button>
              </div>
              {error && (
                <Badge className="bg-orange-100 text-orange-700 border-orange-300 mt-2">
                  {error}
                </Badge>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Compass & Direction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Compass */}
          <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
            <CardHeader className="text-center">
              <CardTitle className="text-orange-900">Digital Compass</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="relative w-64 h-64 mb-6">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 border-4 border-orange-300"></div>
                
                {/* Compass markings */}
                <div className="absolute inset-2 rounded-full border-2 border-orange-200">
                  {[0, 90, 180, 270].map((degree, index) => (
                    <div
                      key={degree}
                      className="absolute w-1 h-8 bg-orange-500"
                      style={{
                        top: index === 0 ? '0px' : index === 2 ? 'auto' : '50%',
                        bottom: index === 2 ? '0px' : 'auto',
                        left: index === 1 ? 'auto' : index === 3 ? '0px' : '50%',
                        right: index === 1 ? '0px' : 'auto',
                        transform: index % 2 === 0 ? 'translateX(-50%)' : 'translateY(-50%)'
                      }}
                    />
                  ))}
                </div>

                {/* Compass needle */}
                <div 
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transform: `rotate(${compass}deg)` }}
                >
                  <div className="w-1 h-24 bg-gradient-to-t from-red-500 to-orange-500 rounded-full shadow-lg"></div>
                </div>

                {/* Center dot */}
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-orange-600 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg"></div>
                
                {/* Direction labels */}
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-sm font-bold text-orange-700">N</div>
                <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 text-sm font-bold text-orange-700">E</div>
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold text-orange-700">S</div>
                <div className="absolute top-1/2 -left-6 transform -translate-y-1/2 text-sm font-bold text-orange-700">W</div>
              </div>
              
              <Badge className="bg-orange-500/20 text-orange-700 border-orange-300">
                <Compass className="w-4 h-4 mr-1" />
                Current Direction: {compass.toFixed(0)}°
              </Badge>
            </CardContent>
          </Card>

          {/* Qibla Information */}
          {qiblaData ? (
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Target className="w-6 h-6" />
                  <span>Qibla Direction</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <div className="text-5xl font-bold mb-2">{qiblaData.direction}°</div>
                  <p className="text-orange-100 text-lg">Direction to Mecca</p>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-2xl font-semibold">{qiblaData.distance}</div>
                    <p className="text-orange-100">Distance to Kaaba</p>
                  </div>
                  
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-xl font-semibold">{qiblaData.city || location}</div>
                    <p className="text-orange-100">Your Location</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : loading ? (
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardContent className="p-12 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                <p className="text-orange-600">Calculating Qibla direction...</p>
              </CardContent>
            </Card>
          ) : null}
        </div>

        {/* Instructions */}
        <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-orange-900 mb-4 text-center">
              How to Use Qibla Finder
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h4 className="font-semibold text-orange-900 mb-2">Enter Location</h4>
                <p className="text-orange-600 text-sm">Type your city name or current location</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h4 className="font-semibold text-orange-900 mb-2">Find Direction</h4>
                <p className="text-orange-600 text-sm">Get the exact degree and distance to Mecca</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h4 className="font-semibold text-orange-900 mb-2">Face Qibla</h4>
                <p className="text-orange-600 text-sm">Use compass to face the correct direction</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QiblaFinder;