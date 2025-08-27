import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator as CalculatorIcon, Plus, Minus, X, Divide, RotateCcw, Percent } from 'lucide-react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [memory, setMemory] = useState(0);
  const [history, setHistory] = useState([]);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      
      setDisplay(String(newValue));
      setPreviousValue(newValue);
      addToHistory(`${currentValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case 'x':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const getOperationSymbol = (op) => {
    switch (op) {
      case '+': return '+';
      case '-': return '-';
      case 'x': return '×';
      case '÷': return '÷';
      default: return '';
    }
  };

  const addToHistory = (calculation) => {
    setHistory(prev => [calculation, ...prev.slice(0, 9)]);
  };

  const memoryAdd = () => {
    setMemory(memory + parseFloat(display));
  };

  const memorySubtract = () => {
    setMemory(memory - parseFloat(display));
  };

  const memoryRecall = () => {
    setDisplay(String(memory));
    setWaitingForOperand(true);
  };

  const memoryClear = () => {
    setMemory(0);
  };

  const percentage = () => {
    const value = parseFloat(display) / 100;
    setDisplay(String(value));
  };

  const sqrt = () => {
    const value = Math.sqrt(parseFloat(display));
    setDisplay(String(value));
    addToHistory(`√${display} = ${value}`);
  };

  const square = () => {
    const value = Math.pow(parseFloat(display), 2);
    setDisplay(String(value));
    addToHistory(`${display}² = ${value}`);
  };

  const sin = () => {
    const radians = (parseFloat(display) * Math.PI) / 180;
    const value = Math.sin(radians);
    setDisplay(String(value.toFixed(8)));
    addToHistory(`sin(${display}°) = ${value.toFixed(8)}`);
  };

  const cos = () => {
    const radians = (parseFloat(display) * Math.PI) / 180;
    const value = Math.cos(radians);
    setDisplay(String(value.toFixed(8)));
    addToHistory(`cos(${display}°) = ${value.toFixed(8)}`);
  };

  const tan = () => {
    const radians = (parseFloat(display) * Math.PI) / 180;
    const value = Math.tan(radians);
    setDisplay(String(value.toFixed(8)));
    addToHistory(`tan(${display}°) = ${value.toFixed(8)}`);
  };

  // Islamic calculation functions
  const calculateZakatGold = () => {
    const goldGrams = parseFloat(display);
    const nisab = 87.48; // grams
    if (goldGrams >= nisab) {
      const zakatAmount = goldGrams * 0.025;
      setDisplay(String(zakatAmount.toFixed(2)));
      addToHistory(`Zakat on ${goldGrams}g gold = ${zakatAmount.toFixed(2)}g`);
    } else {
      setDisplay('Below Nisab');
      addToHistory(`${goldGrams}g gold is below Nisab (${nisab}g)`);
    }
  };

  const Button_Component = ({ onClick, className = '', children, variant = 'default' }) => (
    <Button
      onClick={onClick}
      className={`h-14 text-lg font-semibold transition-all duration-200 transform hover:scale-105 ${
        variant === 'operation' ? 'bg-gradient-to-br from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white' :
        variant === 'number' ? 'bg-white/70 hover:bg-white/90 text-orange-900 border-orange-200' :
        variant === 'clear' ? 'bg-red-500 hover:bg-red-600 text-white' :
        'bg-gray-200 hover:bg-gray-300 text-gray-800'
      } ${className}`}
    >
      {children}
    </Button>
  );

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-orange-900 mb-4">Advanced Calculator</h1>
          <p className="text-lg text-orange-600 mb-6">
            Scientific calculator with Islamic calculation features
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Calculator */}
          <div className="lg:col-span-3">
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center space-x-2">
                  <CalculatorIcon className="w-5 h-5" />
                  <span>Calculator</span>
                </CardTitle>
                {memory !== 0 && (
                  <Badge className="bg-orange-500/20 text-orange-700 border-orange-300 w-fit">
                    Memory: {memory}
                  </Badge>
                )}
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="basic" className="w-full">
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="basic">Basic</TabsTrigger>
                    <TabsTrigger value="scientific">Scientific</TabsTrigger>
                    <TabsTrigger value="islamic">Islamic</TabsTrigger>
                  </TabsList>

                  {/* Display */}
                  <div className="mb-6">
                    <div className="bg-gradient-to-br from-orange-900 to-amber-900 text-white p-6 rounded-xl">
                      <div className="text-right">
                        <div className="text-4xl font-mono font-bold min-h-[3rem] flex items-center justify-end break-all">
                          {display}
                        </div>
                        {operation && (
                          <div className="text-orange-200 text-lg">
                            {previousValue} {getOperationSymbol(operation)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Basic Calculator */}
                  <TabsContent value="basic">
                    <div className="grid grid-cols-4 gap-3">
                      <Button_Component onClick={clear} variant="clear" className="col-span-2">
                        Clear
                      </Button_Component>
                      <Button_Component onClick={() => {
                        setDisplay(display.slice(0, -1) || '0');
                      }}>
                        ←
                      </Button_Component>
                      <Button_Component onClick={() => performOperation('÷')} variant="operation">
                        <Divide className="w-5 h-5" />
                      </Button_Component>

                      <Button_Component onClick={() => inputNumber(7)} variant="number">7</Button_Component>
                      <Button_Component onClick={() => inputNumber(8)} variant="number">8</Button_Component>
                      <Button_Component onClick={() => inputNumber(9)} variant="number">9</Button_Component>
                      <Button_Component onClick={() => performOperation('x')} variant="operation">
                        <X className="w-5 h-5" />
                      </Button_Component>

                      <Button_Component onClick={() => inputNumber(4)} variant="number">4</Button_Component>
                      <Button_Component onClick={() => inputNumber(5)} variant="number">5</Button_Component>
                      <Button_Component onClick={() => inputNumber(6)} variant="number">6</Button_Component>
                      <Button_Component onClick={() => performOperation('-')} variant="operation">
                        <Minus className="w-5 h-5" />
                      </Button_Component>

                      <Button_Component onClick={() => inputNumber(1)} variant="number">1</Button_Component>
                      <Button_Component onClick={() => inputNumber(2)} variant="number">2</Button_Component>
                      <Button_Component onClick={() => inputNumber(3)} variant="number">3</Button_Component>
                      <Button_Component onClick={() => performOperation('+')} variant="operation">
                        <Plus className="w-5 h-5" />
                      </Button_Component>

                      <Button_Component onClick={() => inputNumber(0)} variant="number" className="col-span-2">
                        0
                      </Button_Component>
                      <Button_Component onClick={inputDecimal} variant="number">.</Button_Component>
                      <Button_Component onClick={() => performOperation('=')} variant="operation">=</Button_Component>
                    </div>
                  </TabsContent>

                  {/* Scientific Calculator */}
                  <TabsContent value="scientific">
                    <div className="space-y-4">
                      <div className="grid grid-cols-4 gap-3">
                        <Button_Component onClick={sin}>sin</Button_Component>
                        <Button_Component onClick={cos}>cos</Button_Component>
                        <Button_Component onClick={tan}>tan</Button_Component>
                        <Button_Component onClick={sqrt}>√</Button_Component>
                      </div>
                      
                      <div className="grid grid-cols-4 gap-3">
                        <Button_Component onClick={square}>x²</Button_Component>
                        <Button_Component onClick={percentage}>
                          <Percent className="w-5 h-5" />
                        </Button_Component>
                        <Button_Component onClick={() => {
                          setDisplay(String(Math.PI.toFixed(8)));
                        }}>π</Button_Component>
                        <Button_Component onClick={() => {
                          setDisplay(String(Math.E.toFixed(8)));
                        }}>e</Button_Component>
                      </div>

                      {/* Memory Functions */}
                      <div className="grid grid-cols-4 gap-3">
                        <Button_Component onClick={memoryAdd}>M+</Button_Component>
                        <Button_Component onClick={memorySubtract}>M-</Button_Component>
                        <Button_Component onClick={memoryRecall}>MR</Button_Component>
                        <Button_Component onClick={memoryClear}>MC</Button_Component>
                      </div>

                      {/* Basic number pad (smaller) */}
                      <div className="grid grid-cols-4 gap-2">
                        {[7,8,9,'÷',4,5,6,'x',1,2,3,'-','.',0,'=','+'].map((item, index) => (
                          <Button_Component 
                            key={index}
                            onClick={() => {
                              if (typeof item === 'number') inputNumber(item);
                              else if (item === '.') inputDecimal();
                              else if (['+','-','x','÷','='].includes(item)) performOperation(item);
                            }}
                            variant={['+','-','x','÷','='].includes(item) ? 'operation' : 'number'}
                            className="h-10 text-sm"
                          >
                            {item}
                          </Button_Component>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  {/* Islamic Calculator */}
                  <TabsContent value="islamic">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button_Component 
                          onClick={calculateZakatGold}
                          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white h-16"
                        >
                          <div className="text-center">
                            <div className="font-semibold">Zakat on Gold</div>
                            <div className="text-xs text-orange-100">Enter grams in display</div>
                          </div>
                        </Button_Component>
                        
                        <Button_Component 
                          onClick={() => {
                            const wealth = parseFloat(display);
                            const zakat = wealth * 0.025;
                            setDisplay(String(zakat.toFixed(2)));
                            addToHistory(`Zakat on $${wealth} = $${zakat.toFixed(2)}`);
                          }}
                          className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white h-16"
                        >
                          <div className="text-center">
                            <div className="font-semibold">Zakat Calculator</div>
                            <div className="text-xs text-orange-100">2.5% of wealth</div>
                          </div>
                        </Button_Component>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <Button_Component 
                          onClick={() => {
                            const degrees = parseFloat(display);
                            const radians = degrees * (Math.PI / 180);
                            setDisplay(String(radians.toFixed(6)));
                            addToHistory(`${degrees}° = ${radians.toFixed(6)} rad`);
                          }}
                        >
                          Deg to Rad
                        </Button_Component>
                        
                        <Button_Component 
                          onClick={() => {
                            const radians = parseFloat(display);
                            const degrees = radians * (180 / Math.PI);
                            setDisplay(String(degrees.toFixed(6)));
                            addToHistory(`${radians} rad = ${degrees.toFixed(6)}°`);
                          }}
                        >
                          Rad to Deg
                        </Button_Component>
                      </div>

                      {/* Quick Islamic Values */}
                      <div className="bg-orange-50 rounded-lg p-4">
                        <h4 className="font-semibold text-orange-900 mb-3">Islamic Values</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <Button_Component 
                            onClick={() => setDisplay('87.48')}
                            className="h-8 text-xs"
                          >
                            Gold Nisab (87.48g)
                          </Button_Component>
                          <Button_Component 
                            onClick={() => setDisplay('612.36')}
                            className="h-8 text-xs"
                          >
                            Silver Nisab (612.36g)
                          </Button_Component>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* History Sidebar */}
          <div className="space-y-6">
            <Card className="bg-white/70 backdrop-blur-sm border-orange-200">
              <CardHeader>
                <CardTitle className="text-orange-900 flex items-center justify-between">
                  <span>History</span>
                  <Button
                    onClick={() => setHistory([])}
                    size="sm"
                    variant="outline"
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {history.length > 0 ? (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {history.map((calc, index) => (
                      <div
                        key={index}
                        className="p-2 text-sm bg-orange-50 rounded border border-orange-200 font-mono cursor-pointer hover:bg-orange-100"
                        onClick={() => {
                          const result = calc.split('=')[1]?.trim();
                          if (result) setDisplay(result);
                        }}
                      >
                        {calc}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-orange-600 text-sm text-center py-4">
                    No calculations yet
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Quick Reference */}
            <Card className="bg-gradient-to-br from-orange-500 to-amber-500 text-white">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Reference</h3>
                <div className="space-y-2 text-sm">
                  <div><strong>Zakat Rate:</strong> 2.5%</div>
                  <div><strong>Gold Nisab:</strong> 87.48g</div>
                  <div><strong>Silver Nisab:</strong> 612.36g</div>
                  <div><strong>π (Pi):</strong> 3.14159...</div>
                  <div><strong>e (Euler):</strong> 2.71828...</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;