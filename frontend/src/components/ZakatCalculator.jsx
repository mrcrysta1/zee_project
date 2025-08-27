import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';

const ZakatCalculator = () => {
  const [wealth, setWealth] = useState({
    cash: '',
    savings: '',
    gold: '',
    silver: '',
    business: '',
    investments: '',
    debts: ''
  });

  const [zakatResult, setZakatResult] = useState(null);
  const [nisabValues] = useState({
    gold: 87.48, // grams
    silver: 612.36, // grams
    goldValue: 5845, // USD per gram (example)
    silverValue: 0.74 // USD per gram (example)
  });

  const calculateZakat = () => {
    const totalAssets = 
      parseFloat(wealth.cash || 0) +
      parseFloat(wealth.savings || 0) +
      parseFloat(wealth.gold || 0) +
      parseFloat(wealth.silver || 0) +
      parseFloat(wealth.business || 0) +
      parseFloat(wealth.investments || 0);
    
    const totalDebts = parseFloat(wealth.debts || 0);
    const netWealth = totalAssets - totalDebts;
    
    const goldNisab = nisabValues.gold * nisabValues.goldValue;
    const silverNisab = nisabValues.silver * nisabValues.silverValue;
    const applicableNisab = Math.min(goldNisab, silverNisab);
    
    const zakatDue = netWealth >= applicableNisab ? netWealth * 0.025 : 0;
    
    setZakatResult({
      totalAssets,
      totalDebts,
      netWealth,
      nisabThreshold: applicableNisab,
      zakatDue,
      isEligible: netWealth >= applicableNisab
    });
  };

  const resetCalculation = () => {
    setWealth({
      cash: '',
      savings: '',
      gold: '',
      silver: '',
      business: '',
      investments: '',
      debts: ''
    });
    setZakatResult(null);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Zakat Calculator</h1>
          <p className="text-lg text-orange-600 mb-6">
            Calculate your Zakat obligations according to Islamic principles
          </p>
          <Badge className="bg-orange-500/20 text-orange-700 border-orange-300 text-sm">
            <AlertCircle className="w-4 h-4 mr-1" />
            Zakat Rate: 2.5% of eligible wealth
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-2">
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <Calculator className="w-5 h-5" />
                  <span>Wealth Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="assets" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="assets">Assets</TabsTrigger>
                    <TabsTrigger value="debts">Debts</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="assets" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cash" className="text-orange-700">Cash in Hand (USD)</Label>
                        <Input
                          id="cash"
                          type="number"
                          placeholder="0.00"
                          value={wealth.cash}
                          onChange={(e) => setWealth(prev => ({ ...prev, cash: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="savings" className="text-orange-700">Bank Savings (USD)</Label>
                        <Input
                          id="savings"
                          type="number"
                          placeholder="0.00"
                          value={wealth.savings}
                          onChange={(e) => setWealth(prev => ({ ...prev, savings: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="gold" className="text-orange-700">Gold Value (USD)</Label>
                        <Input
                          id="gold"
                          type="number"
                          placeholder="0.00"
                          value={wealth.gold}
                          onChange={(e) => setWealth(prev => ({ ...prev, gold: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="silver" className="text-orange-700">Silver Value (USD)</Label>
                        <Input
                          id="silver"
                          type="number"
                          placeholder="0.00"
                          value={wealth.silver}
                          onChange={(e) => setWealth(prev => ({ ...prev, silver: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="business" className="text-orange-700">Business Assets (USD)</Label>
                        <Input
                          id="business"
                          type="number"
                          placeholder="0.00"
                          value={wealth.business}
                          onChange={(e) => setWealth(prev => ({ ...prev, business: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="investments" className="text-orange-700">Investments (USD)</Label>
                        <Input
                          id="investments"
                          type="number"
                          placeholder="0.00"
                          value={wealth.investments}
                          onChange={(e) => setWealth(prev => ({ ...prev, investments: e.target.value }))}
                          className="border-orange-300 focus:border-orange-500"
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="debts" className="space-y-6">
                    <div>
                      <Label htmlFor="debts" className="text-orange-700">Total Debts (USD)</Label>
                      <Input
                        id="debts"
                        type="number"
                        placeholder="0.00"
                        value={wealth.debts}
                        onChange={(e) => setWealth(prev => ({ ...prev, debts: e.target.value }))}
                        className="border-orange-300 focus:border-orange-500"
                      />
                      <p className="text-sm text-orange-600 mt-2">
                        Include loans, credit card debts, and other financial obligations
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="flex gap-4 mt-6">
                  <Button 
                    onClick={calculateZakat}
                    className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 flex-1"
                  >
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate Zakat
                  </Button>
                  <Button 
                    onClick={resetCalculation}
                    variant="outline"
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                  >
                    Reset
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div className="space-y-6">
            {/* Nisab Information */}
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Nisab Threshold</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-lg font-semibold">${nisabValues.goldValue * nisabValues.gold}</div>
                    <p className="text-orange-100 text-sm">Gold Nisab ({nisabValues.gold}g)</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="text-lg font-semibold">${nisabValues.silverValue * nisabValues.silver}</div>
                    <p className="text-orange-100 text-sm">Silver Nisab ({nisabValues.silver}g)</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Calculation Result */}
            {zakatResult && (
              <Card className={`${zakatResult.isEligible ? 'bg-green-50 border-green-200' : 'bg-orange-50 border-orange-200'}`}>
                <CardHeader>
                  <CardTitle className={`flex items-center space-x-2 ${zakatResult.isEligible ? 'text-green-700' : 'text-orange-700'}`}>
                    <DollarSign className="w-5 h-5" />
                    <span>Zakat Result</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Assets:</span>
                      <span className="font-medium">${zakatResult.totalAssets.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Debts:</span>
                      <span className="font-medium">-${zakatResult.totalDebts.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold border-t pt-2">
                      <span>Net Wealth:</span>
                      <span>${zakatResult.netWealth.toFixed(2)}</span>
                    </div>
                    
                    {zakatResult.isEligible ? (
                      <div className="bg-green-100 rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-green-700">${zakatResult.zakatDue.toFixed(2)}</div>
                        <p className="text-green-600 text-sm mt-1">Zakat Due This Year</p>
                      </div>
                    ) : (
                      <div className="bg-orange-100 rounded-lg p-4 text-center">
                        <div className="text-lg font-semibold text-orange-700">No Zakat Due</div>
                        <p className="text-orange-600 text-sm mt-1">
                          Wealth below Nisab threshold
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Information */}
        <div className="mt-12">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-orange-900 mb-6 text-center">
                About Zakat
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-orange-900 mb-3">What is Zakat?</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Zakat is one of the Five Pillars of Islam. It's an obligatory charity 
                    that purifies wealth and helps those in need.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-900 mb-3">Who Must Pay?</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Muslims whose wealth exceeds the Nisab threshold and has been 
                    in their possession for one full lunar year.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-900 mb-3">Rate & Recipients</h4>
                  <p className="text-orange-600 text-sm leading-relaxed">
                    Zakat is 2.5% of eligible wealth, given to the poor, needy, 
                    and other categories specified in the Quran.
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

export default ZakatCalculator;