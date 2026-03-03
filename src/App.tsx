import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, ReferenceLine } from 'recharts';
import './App.css';

interface PricePoint {
  time: string;
  yes: number;
  no: number;
}

interface Market {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  yesPrice: number;
  noPrice: number;
  volume: string;
  endDate: string;
  totalShares: number;
  priceHistory: PricePoint[];
  change24h: number;
}

// Generate more realistic price data with fluctuations
const generatePriceHistory = (startYes: number, endYes: number, volatility: number = 3): PricePoint[] => {
  const points: PricePoint[] = [];
  const hours = ['12am', '4am', '8am', '12pm', '4pm', '8pm', '12am', '4am', '8am', '12pm', '4pm', '8pm', '12am', '4am', '8am', '12pm', '4pm', '8pm', 'Now'];

  let currentYes = startYes;
  const trend = (endYes - startYes) / (hours.length - 1);

  for (let i = 0; i < hours.length; i++) {
    // Add randomness but trend toward end price
    const noise = (Math.random() - 0.5) * volatility * 2;
    const trendPull = trend + (endYes - currentYes) * 0.1;
    currentYes = Math.max(5, Math.min(95, currentYes + trendPull + noise));

    // Round to 1 decimal for cleaner display
    const yesVal = Math.round(currentYes * 10) / 10;
    points.push({
      time: hours[i],
      yes: yesVal,
      no: Math.round((100 - yesVal) * 10) / 10,
    });
  }

  // Ensure last point matches current price
  points[points.length - 1] = { time: 'Now', yes: endYes, no: 100 - endYes };

  return points;
};

const markets: Market[] = [
  {
    id: 'nick-supremes',
    category: 'Food & Dining',
    title: 'Nick buys 5+ Supremes dinners this month',
    subtitle: 'March 2026',
    yesPrice: 67,
    noPrice: 33,
    volume: '$1,247',
    endDate: 'Mar 31, 2026',
    totalShares: 2494,
    change24h: 12,
    priceHistory: generatePriceHistory(55, 67, 4),
  },
  {
    id: 'rishabh-os',
    category: 'Academics',
    title: 'Rishabh scores 85+ on OS Midterm',
    subtitle: 'Spring 2026 Exam',
    yesPrice: 72,
    noPrice: 28,
    volume: '$892',
    endDate: 'Mar 15, 2026',
    totalShares: 1784,
    change24h: 5,
    priceHistory: generatePriceHistory(67, 72, 3),
  },
  {
    id: 'shiwon-squat',
    category: 'Fitness',
    title: 'Shiwon hits Squat PR this week',
    subtitle: 'Current PR: 315 lbs',
    yesPrice: 42,
    noPrice: 58,
    volume: '$2,156',
    endDate: 'Mar 9, 2026',
    totalShares: 4312,
    change24h: -8,
    priceHistory: generatePriceHistory(50, 42, 5),
  },
  {
    id: 'rishabh-ml',
    category: 'Academics',
    title: 'Rishabh scores 90+ on ML Midterm',
    subtitle: 'Spring 2026 Exam',
    yesPrice: 38,
    noPrice: 62,
    volume: '$1,567',
    endDate: 'Mar 20, 2026',
    totalShares: 3134,
    change24h: -3,
    priceHistory: generatePriceHistory(41, 38, 4),
  },
];

function MarketCard({ market }: { market: Market }) {
  const isPositive = market.change24h >= 0;

  return (
    <div className="market-card animate-in">
      <div className="market-header">
        <div className="market-category">{market.category}</div>
        <h3 className="market-title">{market.title}</h3>
        <p className="market-subtitle">{market.subtitle}</p>
      </div>

      <div className="chart-legend">
        <span className="legend-item yes">
          <span className="legend-dot yes"></span>
          Yes {market.yesPrice}c
        </span>
        <span className="legend-item no">
          <span className="legend-dot no"></span>
          No {market.noPrice}c
        </span>
      </div>

      <div className="market-chart">
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={market.priceHistory} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#5c5478', fontSize: 10 }}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#5c5478', fontSize: 10 }}
              ticks={[0, 25, 50, 75, 100]}
              width={25}
            />
            <ReferenceLine y={50} stroke="#342b4a" strokeDasharray="3 3" />
            <Tooltip
              contentStyle={{
                background: '#13101c',
                border: '1px solid #342b4a',
                borderRadius: '4px',
                fontSize: '12px',
                padding: '8px 12px',
              }}
              labelStyle={{ color: '#a89ec4', marginBottom: '4px' }}
              formatter={(value, name) => [
                `${value}c`,
                name === 'yes' ? 'Yes' : 'No'
              ]}
            />
            <Line
              type="monotone"
              dataKey="yes"
              stroke="#34d399"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#34d399', stroke: '#0d0a14', strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="no"
              stroke="#f87171"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#f87171', stroke: '#0d0a14', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="market-price-row">
        <div className="market-current-price">
          <span className="current-price-value">{market.yesPrice}c</span>
          <span className={`price-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '+' : ''}{market.change24h}c (24h)
          </span>
        </div>
        <div className="market-probability">
          {market.yesPrice}% implied
        </div>
      </div>

      <div className="market-stats">
        <div className="market-stat">
          <div className="market-stat-label">24h Volume</div>
          <div className="market-stat-value">{market.volume}</div>
        </div>
        <div className="market-stat">
          <div className="market-stat-label">Shares Traded</div>
          <div className="market-stat-value">{market.totalShares.toLocaleString()}</div>
        </div>
        <div className="market-stat">
          <div className="market-stat-label">Expires</div>
          <div className="market-stat-value">{market.endDate}</div>
        </div>
      </div>

      <div className="price-display">
        <div className="price-box yes">
          <div className="price-label">Buy Yes</div>
          <div className="price-value">{market.yesPrice}c</div>
        </div>
        <div className="price-box no">
          <div className="price-label">Buy No</div>
          <div className="price-value">{market.noPrice}c</div>
        </div>
      </div>

      <div className="orderbook-preview">
        <div className="orderbook-bar">
          <div className="orderbook-yes" style={{ width: `${market.yesPrice}%` }} />
          <div className="orderbook-no" style={{ width: `${market.noPrice}%` }} />
        </div>
      </div>

      <div className="trade-buttons">
        <button className="trade-button buy-yes">
          Buy Yes {market.yesPrice}c
        </button>
        <button className="trade-button buy-no">
          Buy No {market.noPrice}c
        </button>
      </div>

      <div className="market-footer">
        <span className="market-meta">{market.totalShares.toLocaleString()} shares traded</span>
        <span className="market-volume">Ends {market.endDate}</span>
      </div>
    </div>
  );
}

function App() {
  const totalShares = markets.reduce((sum, m) => sum + m.totalShares, 0);
  const totalVolume = markets.reduce((sum, m) => sum + parseFloat(m.volume.replace(/[$,]/g, '')), 0);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <TrendingUp size={18} />
            <h1>iHateMyFriends</h1>
          </div>
          <div className="header-stats">
            <div className="stat">
              <div className="stat-label">Active Markets</div>
              <div className="stat-value">{markets.length}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Total Volume</div>
              <div className="stat-value">${totalVolume.toLocaleString()}</div>
            </div>
            <div className="stat">
              <div className="stat-label">Shares Traded</div>
              <div className="stat-value">{totalShares.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="hero animate-in">
            <h2 className="hero-title">
              Prediction Markets
              <br />
              for Friends
            </h2>
            <p className="hero-subtitle">
              Bet on your friends' life events. Will Nick buy Supremes again?
              Will Rishabh ace his midterms? Put your money where your mouth is.
            </p>
          </div>

          <div className="feature-grid animate-in">
            <div className="feature-card">
              <div className="feature-icon">
                <Users size={20} />
              </div>
              <h3>Friend Markets</h3>
              <p>Create markets around your friends' habits, achievements, and predictions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <DollarSign size={20} />
              </div>
              <h3>Real Stakes</h3>
              <p>Trade with real money. Winners take the pot, losers fund the bragging rights</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Activity size={20} />
              </div>
              <h3>Live Tracking</h3>
              <p>Watch prices move as events unfold. Markets resolve based on verified outcomes</p>
            </div>
          </div>

          <section className="markets-section animate-in">
            <div className="section-header">
              <h2>Active Markets</h2>
              <span>{markets.length} markets</span>
            </div>

            <div className="market-grid">
              {markets.map((market) => (
                <MarketCard key={market.id} market={market} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
