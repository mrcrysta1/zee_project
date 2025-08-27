import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ArrowLeftRight, DollarSign, TrendingUp, RefreshCw, Calculator } from 'lucide-react';
import { mockCurrencyRates } from '../mock/data';

const CurrencyExchange = () => {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState(null);
  const [rates, setRates] = useState(mockCurrencyRates);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const currencies = Object.keys(mockCurrencyRates);

  const calculateExchange = () => {
    const inputAmount = parseFloat(amount) || 0;
    const fromRate = rates[fromCurrency].rate;
    const toRate = rates[toCurrency].rate;
    
    // Convert to USD first, then to target currency
    const usdAmount = inputAmount / fromRate;
    const convertedAmount = usdAmount * toRate;
    
    setResult({
      original: inputAmount,
      converted: convertedAmount,
      rate: toRate / fromRate,
      fromSymbol: rates[fromCurrency].symbol,
      toSymbol: rates[toCurrency].symbol
    });
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const refreshRates = () => {
    // Simulate rate updates
    const updatedRates = Object.keys(rates).reduce((acc, currency) => {
      acc[currency] = {
        ...rates[currency],
        rate: rates[currency].rate * (1 + (Math.random() - 0.5) * 0.1)
      };
      return acc;
    }, {});
    
    setRates(updatedRates);
    setLastUpdated(new Date());
  };

  useEffect(() => {
    calculateExchange();
  }, [amount, fromCurrency, toCurrency, rates]);

  const popularPairs = [
    { from: 'USD', to: 'EUR' },
    { from: 'USD', to: 'SAR' },
    { from: 'USD', to: 'AED' },
    { from: 'GBP', to: 'PKR' },
    { from: 'EUR', to: 'TRY' },
    { from: 'USD', to: 'INR' }
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Currency Exchange</h1>
          <p className="text-lg text-orange-600 mb-6">
            Convert between multiple currencies with real-time rates
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Badge className="bg-orange-500/20 text-orange-700 border-orange-300">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
            <Button
              onClick={refreshRates}
              size="sm"
              className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Rates
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Currency Converter */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Currency Converter</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount Input */}
                <div>
                  <Label htmlFor="amount" className="text-orange-700 mb-2 block">Amount</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter amount..."
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-2xl border-orange-300 focus:border-orange-500 h-14"
                  />
                </div>

                {/* Currency Selection */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                  <div className="md:col-span-2">
                    <Label className="text-orange-700 mb-2 block">From</Label>
                    <Select value={fromCurrency} onValueChange={setFromCurrency}>
                      <SelectTrigger className="h-14 border-orange-300 focus:border-orange-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency} value={currency}>
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm">{rates[currency].symbol}</span>
                              <span>{currency}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex justify-center">
                    <Button
                      onClick={swapCurrencies}
                      variant="outline"
                      size="sm"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50 h-14 w-14"
                    >
                      <ArrowLeftRight className="w-5 h-5" />
                    </Button>
                  </div>

                  <div className="md:col-span-2">
                    <Label className="text-orange-700 mb-2 block">To</Label>
                    <Select value={toCurrency} onValueChange={setToCurrency}>
                      <SelectTrigger className="h-14 border-orange-300 focus:border-orange-500">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency} value={currency}>
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm">{rates[currency].symbol}</span>
                              <span>{currency}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Result Display */}
                {result && (
                  <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                    <CardContent className="p-6">
                      <div className="text-center">
                        <div className="text-sm text-orange-100 mb-2">Conversion Result</div>
                        <div className="text-3xl font-bold mb-4">
                          {result.fromSymbol}{result.original.toLocaleString()} = {result.toSymbol}{result.converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-orange-100">
                          Exchange Rate: 1 {fromCurrency} = {result.rate.toFixed(4)} {toCurrency}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quick Convert Buttons */}
                <div>
                  <Label className="text-orange-700 mb-3 block">Quick Convert</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {[1, 10, 100, 1000].map((quickAmount) => (
                      <Button
                        key={quickAmount}
                        onClick={() => setAmount(quickAmount.toString())}
                        variant="outline"
                        size="sm"
                        className="border-orange-300 text-orange-700 hover:bg-orange-50"
                      >
                        {quickAmount}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Exchange Rates Sidebar */}
          <div className="space-y-6">
            {/* Popular Pairs */}
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Popular Pairs</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {popularPairs.map((pair, index) => {
                    const rate = (rates[pair.to].rate / rates[pair.from].rate).toFixed(4);
                    return (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 rounded-lg bg-orange-50 hover:bg-orange-100 transition-colors cursor-pointer"
                        onClick={() => {
                          setFromCurrency(pair.from);
                          setToCurrency(pair.to);
                        }}
                      >
                        <div>
                          <span className="font-semibold text-orange-900">
                            {pair.from}/{pair.to}
                          </span>
                        </div>
                        <div className="text-orange-700 font-mono text-sm">
                          {rate}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* All Exchange Rates */}
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <DollarSign className="w-5 h-5" />
                  <span>Exchange Rates (vs USD)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {currencies.map((currency) => (
                    <div key={currency} className="flex justify-between items-center p-2 rounded hover:bg-orange-50">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs bg-orange-100 px-2 py-1 rounded text-orange-700">
                          {rates[currency].symbol}
                        </span>
                        <span className="text-orange-900 font-medium">{currency}</span>
                      </div>
                      <span className="font-mono text-sm text-orange-700">
                        {rates[currency].rate.toFixed(4)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Currency Info */}
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Currency Info</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <strong>Islamic Currencies:</strong>
                    <div className="text-orange-100 mt-1">
                      SAR (Saudi Riyal), AED (UAE Dirham), PKR (Pakistani Rupee), 
                      TRY (Turkish Lira), EGP (Egyptian Pound)
                    </div>
                  </div>
                  <div>
                    <strong>Major Currencies:</strong>
                    <div className="text-orange-100 mt-1">
                      USD, EUR, GBP, INR, IDR
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Currency Information */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-orange-900 mb-6 text-center">
                Currency Exchange Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-orange-900 mb-3">Multi-Currency Support</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Support for major world currencies including Islamic country currencies 
                    like SAR, AED, PKR, TRY, and more.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-orange-900 mb-3">Real-time Rates</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Get up-to-date exchange rates with regular updates to ensure 
                    accurate currency conversions for your needs.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-orange-900 mb-3">Easy Conversion</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Quick and easy currency conversion with popular pairs and 
                    instant calculation for travel and business needs.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CurrencyExchange;