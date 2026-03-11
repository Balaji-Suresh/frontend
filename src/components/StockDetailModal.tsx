import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { X, TrendingUp, TrendingDown, Target, AlertCircle, CheckCircle } from 'lucide-react';
import { formatINR, formatPercentage, getChangeColor } from '../utils/indianMarket';

interface StockDetailModalProps {
  symbol: string;
  stockData: any;
  recommendation: any;
  onClose: () => void;
}

interface ChartData {
  date: string;
  price: number;
  volume?: number;
}

const StockDetailModal: React.FC<StockDetailModalProps> = ({ symbol, stockData, recommendation, onClose }) => {
  const [timeframe, setTimeframe] = useState<'1d' | '3d' | '1w' | '1y' | '5y'>('1d');
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadChartData();
  }, [timeframe]);

  const loadChartData = () => {
    setLoading(true);
    // Simulate chart data based on timeframe
    const basePrice = stockData?.price || 100;
    const volatility = { '1d': 0.02, '3d': 0.05, '1w': 0.08, '1y': 0.15, '5y': 0.25 }[timeframe];
    
    let dataPoints = { '1d': 24, '3d': 72, '1w': 7, '1y': 52, '5y': 260 }[timeframe];
    const data: ChartData[] = [];

    for (let i = 0; i < dataPoints; i++) {
      const randomChange = (Math.random() - 0.5) * volatility * basePrice;
      const price = basePrice + randomChange * (i / dataPoints);
      data.push({
        date: getDateLabel(i, timeframe),
        price: Math.max(price, basePrice * 0.8)
      });
    }

    setChartData(data);
    setLoading(false);
  };

  const getDateLabel = (index: number, tf: string): string => {
    const now = new Date();
    let date = new Date(now);

    switch (tf) {
      case '1d':
        date.setHours(date.getHours() - (24 - index));
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      case '3d':
        date.setHours(date.getHours() - (72 - index));
        return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      case '1w':
        date.setDate(date.getDate() - (7 - index));
        return date.toLocaleDateString('en-IN', { weekday: 'short' });
      case '1y':
        date.setDate(date.getDate() - (365 - index * 7));
        return date.toLocaleDateString('en-IN', { month: 'short' });
      case '5y':
        date.setDate(date.getDate() - (1825 - index * 7));
        return date.toLocaleDateString('en-IN', { year: '2-digit', month: 'short' });
      default:
        return '';
    }
  };

  const getChartStats = () => {
    if (chartData.length === 0) return { high: 0, low: 0, change: 0, changePercent: 0 };
    
    const prices = chartData.map(d => d.price);
    const high = Math.max(...prices);
    const low = Math.min(...prices);
    const change = chartData[chartData.length - 1].price - chartData[0].price;
    const changePercent = (change / chartData[0].price) * 100;

    return { high, low, change, changePercent };
  };

  const stats = getChartStats();
  const isPositive = stats.change >= 0;

  const getSectorRecommendations = () => {
    const sector = symbol.includes('BANK') ? 'Banking' : 
                   symbol.includes('INFY') || symbol.includes('TCS') ? 'IT' :
                   symbol.includes('HIND') || symbol.includes('UNILEVER') ? 'FMCG' : 'General';
    
    const recommendations: { [key: string]: any } = {
      'Banking': {
        title: 'Banking Sector Analysis',
        description: 'Strong fundamentals with steady growth',
        rating: 4.2,
        factors: ['Stable interest rates', 'Growing deposits', 'Strong capital ratios'],
        risk: 'Medium'
      },
      'IT': {
        title: 'IT Sector Analysis',
        description: 'High growth potential with global exposure',
        rating: 4.5,
        factors: ['Digital transformation', 'Cloud adoption', 'Strong dollar tailwinds'],
        risk: 'Medium-High'
      },
      'FMCG': {
        title: 'FMCG Sector Analysis',
        description: 'Defensive play with consistent dividends',
        rating: 3.8,
        factors: ['Consumer demand', 'Brand strength', 'Pricing power'],
        risk: 'Low'
      },
      'General': {
        title: 'Stock Analysis',
        description: 'Moderate growth potential',
        rating: 3.5,
        factors: ['Market conditions', 'Company performance', 'Economic outlook'],
        risk: 'Medium'
      }
    };

    return recommendations[sector];
  };

  const sectorRec = getSectorRecommendations();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'flex-end',
      zIndex: 1000,
      padding: '16px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px 20px 0 0',
        width: '100%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        margin: '0 auto',
        animation: 'slideUp 0.3s ease-out'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px',
          borderBottom: '1px solid #e2e8f0',
          position: 'sticky',
          top: 0,
          background: 'white',
          zIndex: 10
        }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: '700', margin: 0 }}>{symbol}</h2>
            <p style={{ fontSize: '0.85rem', color: '#4a5568', margin: '4px 0 0 0' }}>Stock Performance</p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: '#f7fafc',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#f7fafc'}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '16px' }}>
          {/* Current Price */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '16px',
            borderRadius: '12px',
            marginBottom: '16px'
          }}>
            <div style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '8px' }}>Current Price</div>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', marginBottom: '8px' }}>
              {formatINR(stockData?.price || 0)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.95rem' }}>
              {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{formatPercentage(stats.changePercent)}</span>
              <span>({stats.change > 0 ? '+' : ''}{stats.change.toFixed(2)})</span>
            </div>
          </div>

          {/* Timeframe Selector */}
          <div style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '16px',
            overflowX: 'auto',
            paddingBottom: '8px'
          }}>
            {(['1d', '3d', '1w', '1y', '5y'] as const).map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                style={{
                  padding: '8px 16px',
                  background: timeframe === tf ? '#667eea' : '#f7fafc',
                  color: timeframe === tf ? 'white' : '#4a5568',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '12px',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                {tf.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Chart */}
          <div style={{
            background: '#f7fafc',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '16px',
            minHeight: '300px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {loading ? (
              <div style={{ textAlign: 'center', color: '#4a5568' }}>
                <div style={{ fontSize: '14px' }}>Loading chart...</div>
              </div>
            ) : chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="date" 
                    stroke="#a0aec0"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#a0aec0' }}
                  />
                  <YAxis 
                    stroke="#a0aec0"
                    style={{ fontSize: '12px' }}
                    tick={{ fill: '#a0aec0' }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      padding: '8px'
                    }}
                    formatter={(value: any) => formatINR(value)}
                  />
                  <Area
                    type="monotone"
                    dataKey="price"
                    stroke="#667eea"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorPrice)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : null}
          </div>

          {/* Chart Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '16px'
          }}>
            <div style={{
              background: '#f7fafc',
              padding: '12px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.8rem', color: '#4a5568', marginBottom: '4px' }}>High</div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{formatINR(stats.high)}</div>
            </div>
            <div style={{
              background: '#f7fafc',
              padding: '12px',
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.8rem', color: '#4a5568', marginBottom: '4px' }}>Low</div>
              <div style={{ fontSize: '1.1rem', fontWeight: '700' }}>{formatINR(stats.low)}</div>
            </div>
          </div>

          {/* AI Recommendation */}
          {recommendation && (
            <div style={{
              background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
              color: 'white',
              padding: '16px',
              borderRadius: '12px',
              marginBottom: '16px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <CheckCircle size={18} />
                <span style={{ fontWeight: '700' }}>AI Recommendation</span>
              </div>
              <div style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                <strong>Action:</strong> {recommendation.recommendation}
              </div>
              <div style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                <strong>Confidence:</strong> {(recommendation.confidence * 100).toFixed(0)}%
              </div>
              <div style={{ fontSize: '0.85rem', opacity: 0.95 }}>
                {recommendation.reason}
              </div>
            </div>
          )}

          {/* Sector Recommendation */}
          <div style={{
            background: '#f7fafc',
            padding: '16px',
            borderRadius: '12px',
            marginBottom: '16px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Target size={18} style={{ color: '#667eea' }} />
              <span style={{ fontWeight: '700', color: '#2d3748' }}>{sectorRec.title}</span>
            </div>
            
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.9rem', color: '#4a5568', marginBottom: '4px' }}>
                {sectorRec.description}
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '8px'
              }}>
                <span style={{ fontSize: '0.85rem', color: '#4a5568' }}>Rating:</span>
                <div style={{
                  display: 'flex',
                  gap: '2px'
                }}>
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: '16px',
                        height: '16px',
                        background: i < Math.floor(sectorRec.rating) ? '#fbbf24' : '#e2e8f0',
                        borderRadius: '2px'
                      }}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: '#4a5568', marginLeft: '4px' }}>
                  {sectorRec.rating}/5
                </span>
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#2d3748', marginBottom: '8px' }}>
                Key Factors:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {sectorRec.factors.map((factor: string, idx: number) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.85rem',
                    color: '#4a5568'
                  }}>
                    <div style={{
                      width: '4px',
                      height: '4px',
                      background: '#667eea',
                      borderRadius: '50%'
                    }} />
                    {factor}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'white',
              borderRadius: '8px',
              fontSize: '0.85rem'
            }}>
              <AlertCircle size={16} style={{ color: '#f59e0b' }} />
              <span style={{ color: '#4a5568' }}>
                <strong>Risk Level:</strong> {sectorRec.risk}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '16px'
          }}>
            <button style={{
              padding: '12px',
              background: '#48bb78',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px',
              minHeight: '44px'
            }}>
              Buy
            </button>
            <button style={{
              padding: '12px',
              background: '#e53e3e',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px',
              minHeight: '44px'
            }}>
              Sell
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default StockDetailModal;
