import React, { useState, useEffect } from 'react';
import { Eye, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { formatINR, getIndianStockPrice, formatPercentage, getChangeColor } from '../utils/indianMarket';

interface Stock {
  symbol: string;
  name: string;
  sector: string;
  price: number;
  change: number;
  changePercent: number;
  priceINR: number;
}

interface StockWatchlistProps {
  onSelectStock: (symbol: string) => void;
}

const StockWatchlist: React.FC<StockWatchlistProps> = ({ onSelectStock }) => {
  const [watchlist, setWatchlist] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);

  const popularStocks = [
    { symbol: 'RELIANCE.NS', name: 'Reliance Industries', sector: 'Energy' },
    { symbol: 'TCS.NS', name: 'Tata Consultancy Services', sector: 'IT' },
    { symbol: 'HDFCBANK.NS', name: 'HDFC Bank', sector: 'Banking' },
    { symbol: 'INFY.NS', name: 'Infosys', sector: 'IT' },
    { symbol: 'ICICIBANK.NS', name: 'ICICI Bank', sector: 'Banking' },
    { symbol: 'HINDUNILVR.NS', name: 'Hindustan Unilever', sector: 'FMCG' },
    { symbol: 'KOTAKBANK.NS', name: 'Kotak Mahindra Bank', sector: 'Banking' },
    { symbol: 'BHARTIARTL.NS', name: 'Bharti Airtel', sector: 'Telecom' }
  ];

  useEffect(() => {
    loadWatchlistData();
    const interval = setInterval(loadWatchlistData, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadWatchlistData = async () => {
    setLoading(true);
    try {
      const stockPromises = popularStocks.map(async (stock) => {
        const priceData = await getIndianStockPrice(stock.symbol);
        return {
          ...stock,
          ...priceData,
          priceINR: priceData.price
        };
      });
      
      const results = await Promise.all(stockPromises);
      setWatchlist(results);
    } catch (error) {
      console.error('Failed to load watchlist data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSectorColor = (sector: string): string => {
    const colors: { [key: string]: string } = {
      'IT': '#667eea',
      'Banking': '#48bb78',
      'Energy': '#e53e3e',
      'FMCG': '#ed8936',
      'Telecom': '#9f7aea'
    };
    return colors[sector] || '#4a5568';
  };

  const handleStockClick = (symbol: string) => {
    onSelectStock(symbol);
  };

  if (loading) {
    return (
      <div className="card">
        <h3>📊 Stock Watchlist</h3>
        <div style={{ textAlign: 'center', padding: '30px 16px', color: '#4a5568' }}>
          <Eye size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
          <p style={{ fontSize: '14px' }}>Loading watchlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ margin: 0 }}>📊 Stock Watchlist</h3>
        <button 
          style={{ 
            background: 'none', 
            border: '1px solid #e2e8f0', 
            borderRadius: '6px', 
            padding: '6px 10px', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#4a5568',
            fontSize: '12px',
            minHeight: '32px'
          }}
          onClick={loadWatchlistData}
        >
          <Plus size={14} />
          Refresh
        </button>
      </div>
      
      <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
        {watchlist.map((stock) => (
          <div 
            key={stock.symbol} 
            className="portfolio-item fade-in"
            style={{ 
              cursor: 'pointer',
              borderRadius: '8px',
              margin: '0 -16px',
              padding: '12px 16px',
              transition: 'background-color 0.2s ease',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
            onClick={() => handleStockClick(stock.symbol)}
            onTouchStart={(e) => e.currentTarget.style.backgroundColor = '#f7fafc'}
            onTouchEnd={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7fafc'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <div className="portfolio-symbol" style={{ fontSize: '0.95rem' }}>{stock.symbol.replace('.NS', '')}</div>
                <div 
                  style={{ 
                    background: getSectorColor(stock.sector),
                    color: 'white',
                    padding: '2px 8px',
                    borderRadius: '12px',
                    fontSize: '0.65rem',
                    fontWeight: '600',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {stock.sector}
                </div>
              </div>
              <div className="portfolio-details" style={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {stock.name}
              </div>
            </div>
            
            <div style={{ textAlign: 'right', marginLeft: '8px', whiteSpace: 'nowrap' }}>
              <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '2px' }}>
                {formatINR(stock.priceINR)}
              </div>
              <div 
                className={`portfolio-details ${getChangeColor(stock.change)}`}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'flex-end',
                  gap: '3px',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}
              >
                {stock.change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {formatPercentage(stock.changePercent)}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div style={{ 
        marginTop: '16px', 
        padding: '12px', 
        background: '#f7fafc', 
        borderRadius: '8px',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: '#4a5568'
      }}>
        💡 Tap any stock to view detailed chart and analysis
      </div>
    </div>
  );
};

export default StockWatchlist;
