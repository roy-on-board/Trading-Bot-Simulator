import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Play, Pause, RotateCcw, Settings, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const TradingBot = () => {
  const [balance, setBalance] = useState(10000);
  const [position, setPosition] = useState(0);
  const [currentPrice, setCurrentPrice] = useState(100);
  const [isRunning, setIsRunning] = useState(false);
  const [priceHistory, setPriceHistory] = useState([{ time: 0, price: 100, balance: 10000 }]);
  const [trades, setTrades] = useState([]);
  const [strategy, setStrategy] = useState('sma');
  const [showSettings, setShowSettings] = useState(false);
  
  // Strategy parameters
  const [smaShort, setSmaShort] = useState(5);
  const [smaLong, setSmaLong] = useState(20);
  const [rsiPeriod, setRsiPeriod] = useState(14);
  const [rsiOverbought, setRsiOverbought] = useState(70);
  const [rsiOversold, setRsiOversold] = useState(30);
  
  const timeRef = useRef(0);
  const intervalRef = useRef(null);

  // Calculate Simple Moving Average
  const calculateSMA = (data, period) => {
    if (data.length < period) return null;
    const slice = data.slice(-period);
    return slice.reduce((sum, item) => sum + item.price, 0) / period;
  };

  // Calculate RSI
  const calculateRSI = (data, period) => {
    if (data.length < period + 1) return 50;
    
    const changes = [];
    for (let i = data.length - period; i < data.length; i++) {
      changes.push(data[i].price - data[i - 1].price);
    }
    
    const gains = changes.filter(c => c > 0).reduce((sum, c) => sum + c, 0) / period;
    const losses = Math.abs(changes.filter(c => c < 0).reduce((sum, c) => sum + c, 0)) / period;
    
    if (losses === 0) return 100;
    const rs = gains / losses;
    return 100 - (100 / (1 + rs));
  };

  // Trading logic
  const executeTrade = (action, price) => {
    const timestamp = new Date().toLocaleTimeString();
    
    if (action === 'BUY' && position === 0 && balance >= price) {
      const shares = Math.floor(balance / price);
      setPosition(shares);
      setBalance(balance - shares * price);
      setTrades(prev => [...prev, { time: timestamp, action: 'BUY', price, shares, total: shares * price }]);
    } else if (action === 'SELL' && position > 0) {
      const total = position * price;
      setBalance(balance + total);
      setTrades(prev => [...prev, { time: timestamp, action: 'SELL', price, shares: position, total }]);
      setPosition(0);
    }
  };

  // Strategy execution
  const executeStrategy = (history, price) => {
    if (strategy === 'sma') {
      const shortSMA = calculateSMA(history, smaShort);
      const longSMA = calculateSMA(history, smaLong);
      
      if (shortSMA && longSMA) {
        if (shortSMA > longSMA && position === 0) {
          executeTrade('BUY', price);
        } else if (shortSMA < longSMA && position > 0) {
          executeTrade('SELL', price);
        }
      }
    } else if (strategy === 'rsi') {
      const rsi = calculateRSI(history, rsiPeriod);
      
      if (rsi < rsiOversold && position === 0) {
        executeTrade('BUY', price);
      } else if (rsi > rsiOverbought && position > 0) {
        executeTrade('SELL', price);
      }
    } else if (strategy === 'momentum') {
      if (history.length >= 3) {
        const recentPrices = history.slice(-3).map(h => h.price);
        const momentum = (recentPrices[2] - recentPrices[0]) / recentPrices[0];
        
        if (momentum > 0.02 && position === 0) {
          executeTrade('BUY', price);
        } else if (momentum < -0.02 && position > 0) {
          executeTrade('SELL', price);
        }
      }
    }
  };

  // Price simulation
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        timeRef.current += 1;
        
        // Simulate price movement with trend and volatility
        const trend = Math.sin(timeRef.current / 20) * 0.5;
        const volatility = (Math.random() - 0.5) * 3;
        const newPrice = Math.max(50, currentPrice + trend + volatility);
        
        setCurrentPrice(newPrice);
        
        const newHistory = [...priceHistory, {
          time: timeRef.current,
          price: newPrice,
          balance: balance + position * newPrice
        }];
        
        setPriceHistory(newHistory);
        executeStrategy(newHistory, newPrice);
        
        // Keep only last 100 data points
        if (newHistory.length > 100) {
          setPriceHistory(newHistory.slice(-100));
        }
      }, 1000);
    }
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, currentPrice, balance, position, strategy, smaShort, smaLong, rsiPeriod]);

  const reset = () => {
    setIsRunning(false);
    setBalance(10000);
    setPosition(0);
    setCurrentPrice(100);
    setPriceHistory([{ time: 0, price: 100, balance: 10000 }]);
    setTrades([]);
    timeRef.current = 0;
  };

  const totalValue = balance + position * currentPrice;
  const profitLoss = totalValue - 10000;
  const profitLossPercent = ((totalValue - 10000) / 10000) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 mb-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <TrendingUp className="w-8 h-8" />
              Trading Bot Simulator
            </h1>
            <div className="flex gap-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all ${
                  isRunning
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {isRunning ? 'Pause' : 'Start'}
              </button>
              <button
                onClick={reset}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                Reset
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold flex items-center gap-2 transition-all"
              >
                <Settings className="w-5 h-5" />
                Settings
              </button>
            </div>
          </div>

          {showSettings && (
            <div className="mb-6 bg-white/5 rounded-lg p-4 border border-white/10">
              <h3 className="text-white font-semibold mb-3">Strategy Settings</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-white/80 text-sm mb-1 block">Strategy</label>
                  <select
                    value={strategy}
                    onChange={(e) => setStrategy(e.target.value)}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded text-white"
                  >
                    <option value="sma">SMA Crossover</option>
                    <option value="rsi">RSI</option>
                    <option value="momentum">Momentum</option>
                  </select>
                </div>
                {strategy === 'sma' && (
                  <>
                    <div>
                      <label className="text-white/80 text-sm mb-1 block">Short SMA: {smaShort}</label>
                      <input
                        type="range"
                        min="3"
                        max="15"
                        value={smaShort}
                        onChange={(e) => setSmaShort(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-white/80 text-sm mb-1 block">Long SMA: {smaLong}</label>
                      <input
                        type="range"
                        min="15"
                        max="50"
                        value={smaLong}
                        onChange={(e) => setSmaLong(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </>
                )}
                {strategy === 'rsi' && (
                  <>
                    <div>
                      <label className="text-white/80 text-sm mb-1 block">RSI Period: {rsiPeriod}</label>
                      <input
                        type="range"
                        min="7"
                        max="21"
                        value={rsiPeriod}
                        onChange={(e) => setRsiPeriod(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="text-white/80 text-sm mb-1 block">Oversold: {rsiOversold}</label>
                      <input
                        type="range"
                        min="20"
                        max="40"
                        value={rsiOversold}
                        onChange={(e) => setRsiOversold(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg p-4 border border-blue-400/30">
              <div className="text-blue-200 text-sm mb-1">Current Price</div>
              <div className="text-2xl font-bold text-white">${currentPrice.toFixed(2)}</div>
            </div>
            <div className="bg-gradient-to-br from-green-500/20 to-green-600/20 rounded-lg p-4 border border-green-400/30">
              <div className="text-green-200 text-sm mb-1">Balance</div>
              <div className="text-2xl font-bold text-white">${balance.toFixed(2)}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 rounded-lg p-4 border border-purple-400/30">
              <div className="text-purple-200 text-sm mb-1">Position</div>
              <div className="text-2xl font-bold text-white">{position} shares</div>
            </div>
            <div className={`bg-gradient-to-br rounded-lg p-4 border ${
              profitLoss >= 0
                ? 'from-emerald-500/20 to-emerald-600/20 border-emerald-400/30'
                : 'from-red-500/20 to-red-600/20 border-red-400/30'
            }`}>
              <div className={profitLoss >= 0 ? 'text-emerald-200' : 'text-red-200'} className="text-sm mb-1">
                Total P&L
              </div>
              <div className={`text-2xl font-bold ${profitLoss >= 0 ? 'text-emerald-300' : 'text-red-300'}`}>
                {profitLoss >= 0 ? '+' : ''}{profitLossPercent.toFixed(2)}%
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-4">Price Chart</h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={priceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="time" stroke="#ffffff60" />
                <YAxis stroke="#ffffff60" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="price" stroke="#3b82f6" strokeWidth={2} dot={false} name="Price" />
                <Line type="monotone" dataKey="balance" stroke="#10b981" strokeWidth={2} dot={false} name="Portfolio Value" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
            <h2 className="text-xl font-bold text-white mb-4">Recent Trades</h2>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {trades.length === 0 ? (
                <div className="text-white/50 text-center py-8">No trades yet</div>
              ) : (
                trades.slice().reverse().map((trade, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border ${
                      trade.action === 'BUY'
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-bold ${
                        trade.action === 'BUY' ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {trade.action}
                      </span>
                      <span className="text-white/60 text-sm">{trade.time}</span>
                    </div>
                    <div className="text-white text-sm">
                      {trade.shares} shares @ ${trade.price.toFixed(2)}
                    </div>
                    <div className="text-white/80 text-sm font-semibold">
                      Total: ${trade.total.toFixed(2)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradingBot;