import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, TrendingDown, Search, Wallet, BarChart3, RefreshCw } from 'lucide-react';
import { mockCryptoData } from '../mock/data';

const CryptoTracker = () => {
  const [cryptoData, setCryptoData] = useState(mockCryptoData);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('price');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [favorites, setFavorites] = useState(['BTC', 'ETH', 'BNB']);

  const filteredData = cryptoData.filter(coin => 
    coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedData = [...filteredData].sort((a, b) => {
    if (sortBy === 'price') return b.price - a.price;
    if (sortBy === 'change') return b.change - a.change;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  const favoriteCoins = cryptoData.filter(coin => favorites.includes(coin.symbol));

  const refreshData = () => {
    // Simulate price updates
    const updatedData = mockCryptoData.map(coin => ({
      ...coin,
      price: coin.price * (1 + (Math.random() - 0.5) * 0.1),
      change: (Math.random() - 0.5) * 10
    }));
    setCryptoData(updatedData);
    setLastUpdated(new Date());
  };

  const toggleFavorite = (symbol) => {
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const formatPrice = (price) => {
    return price < 1 ? `$${price.toFixed(4)}` : `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  const formatChange = (change) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-orange-900 mb-4">Crypto Tracker</h1>
            <p className="text-lg text-orange-600">
              Track 15+ cryptocurrencies with real-time data
            </p>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Badge className="bg-orange-500/20 text-orange-700 border-orange-300">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
            <Button
              onClick={refreshData}
              size="sm"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8 bg-white/70 backdrop-blur-sm border-orange-200">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search cryptocurrencies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-orange-300 focus:border-orange-500"
                />
              </div>
              <div className="flex space-x-2">
                <Button
                  variant={sortBy === 'price' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('price')}
                  className={sortBy === 'price' ? 'bg-orange-500 hover:bg-orange-600' : 'border-orange-300 text-orange-700 hover:bg-orange-50'}
                >
                  Price
                </Button>
                <Button
                  variant={sortBy === 'change' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('change')}
                  className={sortBy === 'change' ? 'bg-orange-500 hover:bg-orange-600' : 'border-orange-300 text-orange-700 hover:bg-orange-50'}
                >
                  Change
                </Button>
                <Button
                  variant={sortBy === 'name' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSortBy('name')}
                  className={sortBy === 'name' ? 'bg-orange-500 hover:bg-orange-600' : 'border-orange-300 text-orange-700 hover:bg-orange-50'}
                >
                  Name
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="all">All Coins</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
            <TabsTrigger value="trending">Trending</TabsTrigger>
          </TabsList>

          {/* All Coins */}
          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedData.map((coin, index) => (
                <Card 
                  key={coin.symbol} 
                  className="bg-white/70 backdrop-blur-sm border-orange-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-orange-900">{coin.symbol}</CardTitle>
                        <p className="text-sm text-orange-600">{coin.name}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(coin.symbol)}
                        className={`text-orange-500 hover:text-orange-600 ${
                          favorites.includes(coin.symbol) ? 'bg-orange-100' : ''
                        }`}
                      >
                        ★
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-2xl font-bold text-orange-900">
                        {formatPrice(coin.price)}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <Badge
                          className={`${
                            coin.change >= 0
                              ? 'bg-green-100 text-green-700 border-green-300'
                              : 'bg-red-100 text-red-700 border-red-300'
                          }`}
                        >
                          {coin.change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                          {formatChange(coin.change)}
                        </Badge>
                      </div>

                      <div className="bg-orange-50 rounded-lg p-3 text-center">
                        <div className="text-xs text-orange-600 mb-1">24h Change</div>
                        <div className={`font-semibold ${coin.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {formatChange(coin.change)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Favorites */}
          <TabsContent value="favorites">
            {favoriteCoins.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteCoins.map((coin) => (
                  <Card 
                    key={coin.symbol} 
                    className="bg-gradient-to-br from-orange-500 to-amber-500 text-white hover:shadow-xl transition-all duration-300"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl">{coin.symbol}</CardTitle>
                          <p className="text-orange-100">{coin.name}</p>
                        </div>
                        <Wallet className="w-6 h-6 text-orange-100" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-3xl font-bold">{formatPrice(coin.price)}</div>
                        
                        <div className="bg-white/20 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <span className="text-orange-100">24h Change:</span>
                            <div className="flex items-center space-x-1">
                              {coin.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                              <span className="font-semibold">{formatChange(coin.change)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
                <CardContent className="p-12 text-center">
                  <BarChart3 className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-orange-900 mb-2">No Favorites Yet</h3>
                  <p className="text-orange-600">
                    Click the star icon on any cryptocurrency to add it to your favorites
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Trending */}
          <TabsContent value="trending">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Top Gainers */}
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-green-700 flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5" />
                    <span>Top Gainers</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cryptoData
                      .filter(coin => coin.change > 0)
                      .sort((a, b) => b.change - a.change)
                      .slice(0, 5)
                      .map((coin) => (
                        <div key={coin.symbol} className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <div>
                            <div className="font-semibold text-green-700">{coin.symbol}</div>
                            <div className="text-sm text-green-600">{formatPrice(coin.price)}</div>
                          </div>
                          <Badge className="bg-green-100 text-green-700 border-green-300">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            {formatChange(coin.change)}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Losers */}
              <Card className="bg-red-50 border-red-200">
                <CardHeader>
                  <CardTitle className="text-red-700 flex items-center space-x-2">
                    <TrendingDown className="w-5 h-5" />
                    <span>Top Losers</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {cryptoData
                      .filter(coin => coin.change < 0)
                      .sort((a, b) => a.change - b.change)
                      .slice(0, 5)
                      .map((coin) => (
                        <div key={coin.symbol} className="flex justify-between items-center p-3 bg-white rounded-lg">
                          <div>
                            <div className="font-semibold text-red-700">{coin.symbol}</div>
                            <div className="text-sm text-red-600">{formatPrice(coin.price)}</div>
                          </div>
                          <Badge className="bg-red-100 text-red-700 border-red-300">
                            <TrendingDown className="w-3 h-3 mr-1" />
                            {formatChange(coin.change)}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Market Overview */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-orange-900 mb-6 text-center">Market Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-700">15+</div>
                  <p className="text-orange-600">Cryptocurrencies</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {cryptoData.filter(coin => coin.change > 0).length}
                  </div>
                  <p className="text-orange-600">Gaining</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {cryptoData.filter(coin => coin.change < 0).length}
                  </div>
                  <p className="text-orange-600">Losing</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-700">
                    ${Math.max(...cryptoData.map(coin => coin.price)).toLocaleString()}
                  </div>
                  <p className="text-orange-600">Highest Price</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CryptoTracker;