import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Compass, Calculator, Calendar, TrendingUp, Cloud, DollarSign, Clock } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: null },
    { path: '/prayer-times', label: 'Prayer Times', icon: Clock },
    { path: '/qibla', label: 'Qibla', icon: Compass },
    { path: '/zakat', label: 'Zakat', icon: DollarSign },
    { path: '/calendar', label: 'Calendar', icon: Calendar },
    { path: '/crypto', label: 'Crypto', icon: TrendingUp },
    { path: '/weather', label: 'Weather', icon: Cloud },
    { path: '/currency', label: 'Currency', icon: DollarSign },
    { path: '/calculator', label: 'Calculator', icon: Calculator }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg backdrop-blur-md border-b border-orange-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transform group-hover:scale-105 transition-all duration-300">
              <span className="text-orange-500 font-bold text-xl">Z</span>
            </div>
            <span className="text-white font-bold text-xl hidden sm:block">Zee Tools</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                    isActive(item.path)
                      ? 'bg-white text-orange-500 shadow-md'
                      : 'text-white hover:bg-white/20 hover:backdrop-blur-sm'
                  }`}
                >
                  {Icon && <Icon size={16} />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                  <Menu size={20} />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64 bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                <div className="mt-8 space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                          isActive(item.path)
                            ? 'bg-orange-500 text-white shadow-md'
                            : 'text-orange-700 hover:bg-orange-100'
                        }`}
                      >
                        {Icon && <Icon size={18} />}
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;