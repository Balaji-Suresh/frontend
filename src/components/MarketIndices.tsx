import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, BarChart3, DollarSign, Activity } from 'lucide-react';
import { getIndianMarketData, formatPercentage, getChangeColor } from '../utils/indianMarket';

interface MarketData {
  value: number;
  change: number;
  changePercent: number;
  isPositive: boolean;
}

interface MarketIndicesProps {
  className?: string;
}

const MarketIndices: React.FC<MarketIndicesProps> = ({ className }) => {
  const [marketData, setMarketData] = useState<{
    nifty50: MarketData;
    bankNifty: MarketData;
    sensex: MarketData;
  } | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  useEffect(() => {
    updateMarketData();
    const interval = setInterval(updateMarketData, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateMarketData = () => {
    const data = getIndianMarketData();
    const updatedData = {
      nifty50: {
        ...data.nifty50,
        value: data.nifty50.value + (Math.random() - 0.5) * 20,
        change: data.nifty50.change + (Math.random() - 0.5) * 5
      },
      bankNifty: {
        ...data.bankNifty,
        value: data.bankNifty.value + (Math.random() - 0.5) * 50,
        change: data.bankNifty.change + (Math.random() - 0.5) * 10
      },
      sensex: {
        ...data.sensex,
        value: data.sensex.value + (Math.random() - 0.5) * 100,
        change: data.sensex.change + (Math.random() - 0.5) * 20
      }
    };
    
    Object.keys(updatedData).forEach(key => {
      const item = updatedData[key as keyof typeof updatedData];
      item.changePercent = (item.change / (item.value - item.change)) * 100;
      item.isPositive = item.change >= 0;
    });
    
    setMarketData(updatedData);
    setLastUpdated(new Date());
  };

  const MarketCard: React.FC<{
    title: string;
    data: MarketData;
    icon: React.ReactNode;
    color: string;
  }> = ({ title, data, icon, color }) => (
    <div className="market-card fade-in" style={{ borderLeft: `4px solid ${color}` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
        <h3 style={{ color, fontSize: '0.9rem' }}>{title}</h3>
        <div style={{ color }}>{icon}</div>
      </div>
      <div className="market-value" style={{ color: '#2d3748', fontSize: '1.1rem' }}>
        {data.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
      <div className={`market-change ${getChangeColor(data.change)}`} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
        {data.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        <span>{formatPercentage(data.changePercent)}</span>
        <span>({data.change > 0 ? '+' : ''}{data.change.toFixed(2)})</span>
      </div>
      <div style={{ fontSize: '0.7rem', color: '#a0aec0', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '3px' }}>
        <Activity size={10} />
        Live
      </div>
    </div>
  );

  if (!marketData) {
    return (
      <div className={`market-overview ${className || ''}`}>
        <div className="market-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100px' }}>
          <div style={{ textAlign: 'center', color: '#4a5568' }}>
            <BarChart3 size={28} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
            <p style={{ fontSize: '12px' }}>Loading market data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`market-overview ${className || ''}`}>
      <MarketCard 
        title="NIFTY 50" 
        data={marketData.nifty50} 
        icon={<BarChart3 size={16} />}
        color="#667eea"
      />
      <MarketCard 
        title="Bank NIFTY" 
        data={marketData.bankNifty} 
        icon={<DollarSign size={16} />}
        color="#48bb78"
      />
      <MarketCard 
        title="SENSEX" 
        data={marketData.sensex} 
        icon={<TrendingUp size={16} />}
        color="#e53e3e"
      />
      
      <div style={{ 
        gridColumn: '1 / -1', 
        textAlign: 'center', 
        fontSize: '0.75rem', 
        color: '#4a5568',
        marginTop: '8px'
      }}>
        Updated: {lastUpdated.toLocaleTimeString('en-IN')}
      </div>
    </div>
  );
};

export default MarketIndices;
