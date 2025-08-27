import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  Compass, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  Cloud, 
  Calculator,
  ArrowRight,
  Star,
  MapPin,
  User
} from 'lucide-react';

const HomePage = () => {
  const tools = [
    {
      title: 'Prayer Times',
      description: 'Get accurate prayer times for any location worldwide',
      icon: Clock,
      path: '/prayer-times',
      color: 'from-orange-400 to-red-400'
    },
    {
      title: 'Qibla Finder',
      description: 'Find the direction to Mecca from anywhere',
      icon: Compass,
      path: '/qibla',
      color: 'from-amber-400 to-orange-400'
    },
    {
      title: 'Zakat Calculator',
      description: 'Calculate your Zakat obligations accurately',
      icon: DollarSign,
      path: '/zakat',
      color: 'from-yellow-400 to-amber-400'
    },
    {
      title: 'Islamic Calendar',
      description: 'Track Islamic dates and important events',
      icon: Calendar,
      path: '/calendar',
      color: 'from-orange-400 to-yellow-400'
    },
    {
      title: 'Crypto Tracker',
      description: 'Monitor 15+ cryptocurrencies with real-time data',
      icon: TrendingUp,
      path: '/crypto',
      color: 'from-amber-400 to-yellow-400'
    },
    {
      title: 'Weather Tool',
      description: 'Weather updates for major Islamic cities',
      icon: Cloud,
      path: '/weather',
      color: 'from-orange-400 to-amber-400'
    },
    {
      title: 'Currency Exchange',
      description: 'Multi-currency exchange rates and converter',
      icon: DollarSign,
      path: '/currency',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      title: 'Advanced Calculator',
      description: 'Scientific calculator with Islamic calculations',
      icon: Calculator,
      path: '/calculator',
      color: 'from-amber-400 to-red-400'
    }
  ];

  const quotes = [
    "And it is He who created the heavens and earth in truth. And the day He says, 'Be,' and it is, His word is the truth.",
    "Allah does not burden a soul beyond that it can bear.",
    "And whoever relies upon Allah - then He is sufficient for him. Indeed, Allah will accomplish His purpose."
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-amber-500 to-yellow-400 opacity-10"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-6 bg-orange-500/20 text-orange-700 border-orange-300">
              <Star className="w-4 h-4 mr-1" />
              Islamic Tools Platform 2025
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-orange-900 mb-6 leading-tight">
              <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                Zee Tools
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-orange-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Your comprehensive Islamic companion with prayer times, Qibla finder, Zakat calculator, 
              and advanced financial tools - all in one beautiful platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                asChild
                size="lg" 
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 px-8 py-3"
              >
                <Link to="/prayer-times" className="flex items-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-orange-300 text-orange-700 hover:bg-orange-50 px-8 py-3"
              >
                Explore Tools
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
              Islamic Tools & Resources
            </h2>
            <p className="text-lg text-orange-600 max-w-2xl mx-auto">
              Everything you need for your Islamic journey, from daily prayers to financial calculations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-orange-200 overflow-hidden bg-white/70 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} mb-4 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-orange-900 mb-2 group-hover:text-orange-700 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="text-orange-600 mb-4 text-sm leading-relaxed">
                      {tool.description}
                    </p>
                    <Button 
                      asChild
                      variant="ghost" 
                      className="w-full text-orange-600 hover:text-white hover:bg-gradient-to-r hover:from-orange-500 hover:to-amber-500 transition-all duration-300"
                    >
                      <Link to={tool.path} className="flex items-center justify-center space-x-2">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Islamic Quotes Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-orange-900 mb-8">Daily Inspiration</h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200">
              <div className="space-y-6">
                {quotes.map((quote, index) => (
                  <blockquote key={index} className="text-lg text-orange-700 italic leading-relaxed">
                    "{quote}"
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-orange-200">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-orange-900 mb-4">About Zain Qureshi (Zee)</h2>
              <div className="flex justify-center mb-6">
                <div className="flex items-center space-x-4">
                  <Badge className="bg-orange-500/20 text-orange-700 border-orange-300">
                    <MapPin className="w-4 h-4 mr-1" />
                    Full Stack Developer
                  </Badge>
                  <Badge className="bg-amber-500/20 text-amber-700 border-amber-300">
                    Data Analytics Expert
                  </Badge>
                </div>
              </div>
              <p className="text-lg text-orange-600 leading-relaxed mb-6">
                Passionate full stack developer and data analytics expert dedicated to creating meaningful 
                technology solutions for the Muslim community. With expertise in modern web technologies 
                and data science, I built Zee Tools to provide comprehensive Islamic utilities in one 
                beautiful, accessible platform.
              </p>
              <p className="text-orange-700 font-medium">
                "Technology should serve humanity and bring us closer to our faith and community."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-lg mb-2">© 2025 Zee Tools - Islamic Utilities Platform</p>
          <p className="text-orange-100">Built with ❤️ by Zain Qureshi</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;