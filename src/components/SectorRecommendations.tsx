import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Target, AlertCircle, CheckCircle, Zap } from 'lucide-react';
import { formatINR, formatPercentage } from '../utils/indianMarket';

interface SectorData {
  name: string;
  icon: string;
  rating: number;
  trend: 'up' | 'down' | 'stable';
  trendPercent: number;
  description: string;
  topStocks: Array<{
    symbol: string;
    name: string;
    price: number;
    change: number;
    recommendation: 'BUY' | 'HOLD' | 'SELL';
  }>;
  factors: string[];
  risks: string[];
  opportunities: string[];
  riskLevel: 'Low' | 'Medium' | 'Medium-High' | 'High';
}

interface SectorRecommendationsProps {
  onSelectStock?: (symbol: string) => void;
}

const SectorRecommendations: React.FC<SectorRecommendationsProps> = ({ onSelectStock }) => {
  const [selectedSector, setSelectedSector] = useState<'banking' | 'it' | 'fmcg'>('banking');

  const sectorData: { [key: string]: SectorData } = {
    banking: {
      name: 'Banking Sector',
      icon: '🏦',
      rating: 4.2,
      trend: 'up',
      trendPercent: 2.5,
      description: 'Strong fundamentals with steady growth and stable interest rates',
      topStocks: [
        { symbol: 'HDFCBANK.NS', name: 'HDFC Bank', price: 1850, change: 1.2, recommendation: 'BUY' },
        { symbol: 'ICICIBANK.NS', name: 'ICICI Bank', price: 950, change: 0.8, recommendation: 'BUY' },
        { symbol: 'KOTAKBANK.NS', name: 'Kotak Bank', price: 1650, change: -0.5, recommendation: 'HOLD' }
      ],
      factors: [
        'Stable interest rates environment',
        'Growing deposits and advances',
        'Strong capital adequacy ratios',
        'Digital banking adoption',
        'Improving asset quality'
      ],
      risks: [
        'Interest rate volatility',
        'Credit risk exposure',
        'Regulatory changes',
        'Economic slowdown impact'
      ],
      opportunities: [
        'Retail lending growth',
        'Digital transformation',
        'Cross-selling opportunities',
        'Emerging market expansion'
      ],
      riskLevel: 'Medium'
    },
    it: {
      name: 'IT Sector',
      icon: '💻',
      rating: 4.5,
      trend: 'up',
      trendPercent: 3.8,
      description: 'High growth potential with strong global exposure and digital transformation',
      topStocks: [
        { symbol: 'TCS.NS', name: 'Tata Consultancy Services', price: 3850, change: 2.1, recommendation: 'BUY' },
        { symbol: 'INFY.NS', name: 'Infosys', price: 1650, change: 1.5, recommendation: 'BUY' },
        { symbol: 'WIPRO.NS', name: 'Wipro', price: 420, change: 0.3, recommendation: 'HOLD' }
      ],
      factors: [
        'Strong dollar tailwinds',
        'Cloud adoption acceleration',
        'Digital transformation demand',
        'Global IT spending growth',
        'Skilled talent pool'
      ],
      risks: [
        'Currency fluctuations',
        'Geopolitical tensions',
        'Talent attrition',
        'Client concentration risk'
      ],
      opportunities: [
        'AI and ML integration',
        'Cybersecurity services',
        'Cloud migration projects',
        'Emerging market expansion'
      ],
      riskLevel: 'Medium-High'
    },
    fmcg: {
      name: 'FMCG Sector',
      icon: '🛒',
      rating: 3.8,
      trend: 'stable',
      trendPercent: 0.5,
      description: 'Defensive play with consistent dividends and strong brand value',
      topStocks: [
        { symbol: 'HINDUNILVR.NS', name: 'Hindustan Unilever', price: 2450, change: 0.2, recommendation: 'HOLD' },
        { symbol: 'NESTLEIND.NS', name: 'Nestle India', price: 2150, change: -0.8, recommendation: 'HOLD' },
        { symbol: 'BRITANNIA.NS', name: 'Britannia', price: 4850, change: 1.1, recommendation: 'BUY' }
      ],
      factors: [
        'Strong consumer demand',
        'Brand loyalty and pricing power',
        'Consistent dividend payouts',
        'Rural market penetration',
        'Supply chain efficiency'
      ],
      risks: [
        'Input cost inflation',
        'Regulatory changes',
        'Changing consumer preferences',
        'Competition from e-commerce'
      ],
      opportunities: [
        'Premium product lines',
        'E-commerce expansion',
        'Rural market growth',
        'Health and wellness segment'
      ],
      riskLevel: 'Low'
    }
  };

  const sector = sectorData[selectedSector];

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp size={20} style={{ color: '#48bb78' }} />;
      case 'down':
        return <TrendingDown size={20} style={{ color: '#e53e3e' }} />;
      default:
        return <Zap size={20} style={{ color: '#f59e0b' }} />;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return '#48bb78';
      case 'Medium':
        return '#f59e0b';
      case 'Medium-High':
      case 'High':
        return '#e53e3e';
      default:
        return '#4a5568';
    }
  };

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'BUY':
        return '#48bb78';
      case 'HOLD':
        return '#f59e0b';
      case 'SELL':
        return '#e53e3e';
      default:
        return '#4a5568';
    }
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Sector Selector */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: '12px',
        marginBottom: '24px'
      }}>
        {(['banking', 'it', 'fmcg'] as const).map((sector) => (
          <button
            key={sector}
            onClick={() => setSelectedSector(sector)}
            style={{
              padding: '16px',
              background: selectedSector === sector ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
              color: selectedSector === sector ? 'white' : '#2d3748',
              border: selectedSector === sector ? 'none' : '1px solid #e2e8f0',
              borderRadius: '12px',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              textAlign: 'center',
              fontSize: '14px'
            }}
          >
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>
              {sectorData[sector].icon}
            </div>
            {sectorData[sector].name.split(' ')[0]}
          </button>
        ))}
      </div>

      {/* Sector Overview */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0, marginBottom: '4px' }}>
              {sector.icon} {sector.name}
            </h2>
            <p style={{ color: '#4a5568', fontSize: '14px', margin: 0 }}>
              {sector.description}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              {getTrendIcon(sector.trend)}
              <span style={{
                fontSize: '1.3rem',
                fontWeight: '700',
                color: sector.trend === 'up' ? '#48bb78' : sector.trend === 'down' ? '#e53e3e' : '#f59e0b'
              }}>
                {sector.trend === 'up' ? '+' : ''}{sector.trendPercent}%
              </span>
            </div>
            <div style={{ display: 'flex', gap: '2px' }}>
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: '16px',
                    height: '16px',
                    background: i < Math.floor(sector.rating) ? '#fbbf24' : '#e2e8f0',
                    borderRadius: '2px'
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: '12px', color: '#4a5568', marginLeft: '4px' }}>
              {sector.rating}/5
            </span>
          </div>
        </div>

        {/* Risk Level */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px',
          background: '#f7fafc',
          borderRadius: '8px',
          marginBottom: '16px'
        }}>
          <AlertCircle size={16} style={{ color: getRiskColor(sector.riskLevel) }} />
          <span style={{ fontSize: '14px', color: '#4a5568' }}>
            <strong>Risk Level:</strong> <span style={{ color: getRiskColor(sector.riskLevel) }}>
              {sector.riskLevel}
            </span>
          </span>
        </div>
      </div>

      {/* Top Stocks */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '16px', margin: 0 }}>
          Top Stocks in {sector.name}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {sector.topStocks.map((stock) => (
            <div
              key={stock.symbol}
              onClick={() => onSelectStock?.(stock.symbol)}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                background: '#f7fafc',
                borderRadius: '8px',
                cursor: onSelectStock ? 'pointer' : 'default',
                transition: 'background 0.2s',
                border: '1px solid #e2e8f0'
              }}
              onMouseEnter={(e) => {
                if (onSelectStock) e.currentTarget.style.background = '#eef2ff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f7fafc';
              }}
            >
              <div>
                <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '4px' }}>
                  {stock.symbol.replace('.NS', '')}
                </div>
                <div style={{ fontSize: '12px', color: '#4a5568' }}>
                  {stock.name}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: '700', fontSize: '14px', marginBottom: '4px' }}>
                  {formatINR(stock.price)}
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: stock.change >= 0 ? '#48bb78' : '#e53e3e'
                }}>
                  {stock.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {formatPercentage(stock.change)}
                </div>
              </div>
              <div style={{
                padding: '4px 12px',
                background: getRecommendationColor(stock.recommendation),
                color: 'white',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '700',
                marginLeft: '12px',
                whiteSpace: 'nowrap'
              }}>
                {stock.recommendation}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px',
        marginBottom: '20px'
      }}>
        {/* Positive Factors */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <CheckCircle size={18} style={{ color: '#48bb78' }} />
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '700' }}>Positive Factors</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sector.factors.map((factor, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                fontSize: '13px',
                color: '#4a5568'
              }}>
                <div style={{
                  width: '4px',
                  height: '4px',
                  background: '#48bb78',
                  borderRadius: '50%',
                  marginTop: '6px',
                  flexShrink: 0
                }} />
                {factor}
              </div>
            ))}
          </div>
        </div>

        {/* Risks */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <AlertCircle size={18} style={{ color: '#e53e3e' }} />
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '700' }}>Risks</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sector.risks.map((risk, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                fontSize: '13px',
                color: '#4a5568'
              }}>
                <div style={{
                  width: '4px',
                  height: '4px',
                  background: '#e53e3e',
                  borderRadius: '50%',
                  marginTop: '6px',
                  flexShrink: 0
                }} />
                {risk}
              </div>
            ))}
          </div>
        </div>

        {/* Opportunities */}
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Target size={18} style={{ color: '#667eea' }} />
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '700' }}>Opportunities</h4>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sector.opportunities.map((opp, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                fontSize: '13px',
                color: '#4a5568'
              }}>
                <div style={{
                  width: '4px',
                  height: '4px',
                  background: '#667eea',
                  borderRadius: '50%',
                  marginTop: '6px',
                  flexShrink: 0
                }} />
                {opp}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectorRecommendations;
