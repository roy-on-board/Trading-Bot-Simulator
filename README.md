🤖 Trading Bot Simulator

A real-time algorithmic trading simulator built with React that demonstrates various automated trading strategies. Perfect for learning about algorithmic trading, backtesting strategies, and understanding market dynamics without risking real money.


🎯 Features
Trading Strategies

SMA Crossover: Simple Moving Average crossover strategy with customizable short and long periods
RSI Strategy: Relative Strength Index based trading with adjustable overbought/oversold levels
Momentum Trading: Trades based on recent price momentum and trend strength

Real-time Simulation

✨ Dynamic price generation with realistic trends and volatility
📊 Live portfolio value tracking
🔄 Automatic trade execution based on strategy signals
⚡ 1-second update intervals for fast-paced simulation

Interactive Dashboard

📈 Real-time price and portfolio value charts
💼 Live P&L tracking with percentage gains/losses
📜 Complete trade history log
⚙️ Adjustable strategy parameters on-the-fly
🎮 Start/Pause/Reset controls

🚀 Getting Started
Prerequisites

Node.js (v14 or higher)
npm or yarn

Installation

Clone the repository:

bashgit clone https://github.com/roy-on-board/Trading-Bot-Simulator/
cd trading-bot-simulator

Install dependencies:

bashnpm install

Start the development server:

bashnpm start

Open your browser and navigate to http://localhost:3000

📦 Dependencies
json{
  "react": "^18.x",
  "recharts": "^2.x",
  "lucide-react": "^0.263.1"
}
🎮 How to Use

Select a Strategy: Choose from SMA Crossover, RSI, or Momentum in the settings panel
Adjust Parameters: Fine-tune strategy parameters using the sliders
Start Trading: Click the "Start" button to begin the simulation
Monitor Performance: Watch the price chart and track your P&L in real-time
Review Trades: Check the trade history panel to see all executed trades
Reset: Click "Reset" to start fresh with $10,000 initial balance

📊 Trading Strategies Explained
SMA Crossover Strategy

Buy Signal: When short-term SMA crosses above long-term SMA
Sell Signal: When short-term SMA crosses below long-term SMA
Parameters:

Short SMA: 3-15 periods (default: 5)
Long SMA: 15-50 periods (default: 20)



RSI Strategy

Buy Signal: When RSI falls below oversold threshold
Sell Signal: When RSI rises above overbought threshold
Parameters:

RSI Period: 7-21 periods (default: 14)
Oversold: 20-40 (default: 30)
Overbought: 60-80 (default: 70)



Momentum Strategy

Buy Signal: Strong positive momentum (>2% over 3 periods)
Sell Signal: Strong negative momentum (<-2% over 3 periods)
No parameters: Uses fixed 3-period lookback

🔧 Configuration
You can modify the initial settings in the component:
javascriptconst [balance, setBalance] = useState(10000);  // Starting balance
const [currentPrice, setCurrentPrice] = useState(100);  // Initial price
const [strategy, setStrategy] = useState('sma');  // Default strategy
📈 Performance Metrics
The simulator tracks:

Current Price: Real-time simulated market price
Balance: Available cash for trading
Position: Number of shares currently held
Total P&L: Profit/Loss percentage from starting balance
Portfolio Value: Total worth (balance + position value)

🎨 UI Components

Price Chart: Visual representation of price movement and portfolio value
Dashboard Cards: Display key metrics in real-time
Settings Panel: Customize strategy parameters
Trade Log: Complete history of all executed trades

🛠️ Technical Details
Architecture

Built with React Hooks (useState, useEffect, useRef)
Recharts for data visualization
Lucide React for icons
Tailwind CSS for styling

Price Simulation
The bot simulates realistic price movements using:

Sinusoidal trends for medium-term patterns
Random volatility for short-term fluctuations
Price bounds to prevent unrealistic values

⚠️ Disclaimer
This is a simulation tool for educational purposes only.

Not financial advice
Past performance does not guarantee future results
Always do your own research before trading with real money
Real markets are far more complex than this simulation
Use at your own risk

🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

Fork the project
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request

📝 Future Enhancements

 Add more trading strategies (MACD, Bollinger Bands)
 Historical data import functionality
 Strategy backtesting with custom data
 Multiple asset trading simulation
 Risk management features (stop-loss, take-profit)
 Export trade history to CSV
 Performance analytics dashboard
 Paper trading with real market data
