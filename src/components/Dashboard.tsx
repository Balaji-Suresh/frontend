import React, { useState, useEffect } from 'react';
import { stockAPI, tradingAPI } from '../services/api';
import MarketIndices from './MarketIndices';
import StockWatchlist from './StockWatchlist';
import StockDetailModal from './StockDetailModal';
import SectorRecommendations from './SectorRecommendations';
import { 
  formatINR, 
  formatPercentage, 
  getChangeColor,
  convertUSDToINR,
  indianStocks 
} from '../utils/indianMarket';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  ShoppingCart, 
  DollarSign, 
  BarChart3,
  LogOut,
  Bot,
  Wallet,
  Activity,
  PieChart,
  Clock,
  Lightbulb
} from 'lucide-react';

interface DashboardProps {
  user: any;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [symbol, setSymbol] = useState('RELIANCE.NS');
  const [quantity, setQuantity] = useState(1);
  const [stockData, setStockData] = useState<any>(null);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('trading');
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    loadPortfolio();
    loadTransactions();
  }, []);

  const loadStockData = async () => {
    setLoading(true);
    try {
      const [stockResponse, recResponse] = await Promise.all([
        stockAPI.getPrice(symbol),
        stockAPI.getRecommendation(symbol)
      ]);
      
      const stockDataINR = {
        ...stockResponse.data,
        price: symbol.includes('.NS') ? stockResponse.data.price : convertUSDToINR(stockResponse.data.price),
        originalPrice: stockResponse.data.price
      };
      
      setStockData(stockDataINR);
      setRecommendation(recResponse.data);
    } catch (error) {
      alert('Failed to load stock data');
    } finally {
      setLoading(false);
    }
  };

  const loadPortfolio = async () => {
    try {
      const response = await stockAPI.getPortfolio();
      const portfolioINR = response.data.map((item: any) => ({
        ...item,
        currentPrice: item.symbol?.includes('.NS') ? item.currentPrice : convertUSDToINR(item.currentPrice),
        totalValue: item.symbol?.includes('.NS') ? item.totalValue : convertUSDToINR(item.totalValue)
      }));
      setPortfolio(portfolioINR);
    } catch (error) {
      console.error('Failed to load portfolio');
    }
  };

  const loadTransactions = async () => {
    try {
      const response = await tradingAPI.getTransactions();
      const transactionsINR = response.data.map((item: any) => ({
        ...item,
        total: item.symbol?.includes('.NS') ? item.total : convertUSDToINR(item.total)
      }));
      setTransactions(transactionsINR);
    } catch (error) {
      console.error('Failed to load transactions');
    }
  };

  const handleBuy = async () => {
    try {
      await tradingAPI.buyStock(symbol, quantity);
      alert('Stock purchased successfully!');
      loadPortfolio();
      loadTransactions();
    } catch (error) {
      alert('Purchase failed');
    }
  };

  const handleSell = async () => {
    try {
      await tradingAPI.sellStock(symbol, quantity);
      alert('Stock sold successfully!');
      loadPortfolio();
      loadTransactions();
    } catch (error) {
      alert('Sale failed');
    }
  };

  const handleStockSelect = (selectedSymbol: string) => {
    setSymbol(selectedSymbol);
    setActiveTab('trading');
  };

  const handleOpenDetail = () => {
    if (stockData) {
      setShowDetailModal(true);
    }
  };

  const getTotalPortfolioValue = () => {
    return portfolio.reduce((total, holding) => total + (holding.totalValue || 0), 0);
  };

  const getPortfolioChange = () => {
    const totalValue = getTotalPortfolioValue();
    const mockChange = totalValue * 0.02;
    return { value: mockChange, percentage: 2.0 };
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">🇮🇳 Stock Market</h1>
        <div style={{ display: 'flex', gap: '6px', width: '100%', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setActiveTab('trading')}
            style={{
              padding: '6px 12px',
              background: activeTab === 'trading' ? '#667eea' : 'transparent',
              color: activeTab === 'trading' ? 'white' : '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              minHeight: '32px',
              whiteSpace: 'nowrap'
            }}
          >
            Trading
          </button>
          <button 
            onClick={() => setActiveTab('portfolio')}
            style={{
              padding: '6px 12px',
              background: activeTab === 'portfolio' ? '#667eea' : 'transparent',
              color: activeTab === 'portfolio' ? 'white' : '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              minHeight: '32px',
              whiteSpace: 'nowrap'
            }}
          >
            Portfolio
          </button>
          <button 
            onClick={() => setActiveTab('recommendations')}
            style={{
              padding: '6px 12px',
              background: activeTab === 'recommendations' ? '#667eea' : 'transparent',
              color: activeTab === 'recommendations' ? 'white' : '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: '600',
              minHeight: '32px',
              whiteSpace: 'nowrap'
            }}
          >
            <Lightbulb size={12} style={{ marginRight: '4px', display: 'inline' }} />
            AI Insights
          </button>
        </div>
        <div className="user-info">
          <div className="balance-display">
            <Wallet size={14} />
            {formatINR(convertUSDToINR(user.balance || 10000))}
          </div>
          <button onClick={onLogout} className="logout-btn">
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Market Overview */}
        <MarketIndices />

        {/* Main Content */}
        {activeTab === 'trading' && (
          <div className="main-grid">
            {/* Stock Trading */}
            <div className="card">
              <h3>🔍 Stock Trading</h3>
              
              <div className="search-container">
                <select 
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                  className="search-input"
                >
                  <option value="">Select Stock</option>
                  <optgroup label="Indian Stocks (NSE)">
                    {indianStocks.map(stock => (
                      <option key={stock} value={stock}>
                        {stock.replace('.NS', '')} - NSE
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="US Stocks">
                    <option value="AAPL">AAPL - Apple Inc.</option>
                    <option value="GOOGL">GOOGL - Alphabet Inc.</option>
                    <option value="TSLA">TSLA - Tesla Inc.</option>
                    <option value="MSFT">MSFT - Microsoft Corp.</option>
                  </optgroup>
                </select>
                <button onClick={loadStockData} className="search-btn" disabled={loading}>
                  <Search size={14} />
                  {loading ? 'Loading...' : 'Get Quote'}
                </button>
              </div>

              {stockData && (
                <div className="stock-info fade-in" onClick={handleOpenDetail} style={{ cursor: 'pointer' }}>
                  <div className="stock-symbol">{stockData.symbol}</div>
                  <div className="stock-price">{formatINR(stockData.price)}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '14px' }} className={getChangeColor(stockData.change)}>
                    {stockData.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {formatPercentage(parseFloat(stockData.changePercent?.replace('%', '') || '0'))} 
                    ({stockData.change > 0 ? '+' : ''}{stockData.change})
                  </div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '8px' }}>
                    👆 Click to view detailed chart
                  </div>
                </div>
              )}

              {recommendation && (
                <div className="ai-recommendation fade-in">
                  <div className="recommendation-header">
                    <Bot size={16} />
                    <span>AI Recommendation</span>
                    <div className="recommendation-badge">
                      {recommendation.recommendation}
                    </div>
                  </div>
                  <p style={{ marginBottom: '8px' }}><strong>Confidence:</strong> {(recommendation.confidence * 100).toFixed(0)}%</p>
                  <p style={{ marginBottom: '8px' }}><strong>Reason:</strong> {recommendation.reason}</p>
                  <p><strong>Target:</strong> {formatINR(
                    symbol.includes('.NS') ? recommendation.targetPrice : convertUSDToINR(recommendation.targetPrice)
                  )}</p>
                </div>
              )}

              <div className="trading-controls">
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="quantity-input"
                  placeholder="Qty"
                />
                <button onClick={handleBuy} className="btn-buy">
                  <ShoppingCart size={14} />
                  Buy
                </button>
                <button onClick={handleSell} className="btn-sell">
                  <TrendingDown size={14} />
                  Sell
                </button>
              </div>
            </div>

            {/* Stock Watchlist */}
            <StockWatchlist onSelectStock={handleStockSelect} />
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="main-grid">
            {/* Portfolio Overview */}
            <div className="card">
              <h3>💼 Portfolio Overview</h3>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ color: '#4a5568', fontSize: '14px' }}>Total Value</span>
                  <span style={{ fontSize: '1.3rem', fontWeight: '700' }}>
                    {formatINR(getTotalPortfolioValue())}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#4a5568', fontSize: '14px' }}>Today's Change</span>
                  <span className={getChangeColor(getPortfolioChange().value)} style={{ fontWeight: '600', fontSize: '14px' }}>
                    {formatINR(getPortfolioChange().value)} ({formatPercentage(getPortfolioChange().percentage)})
                  </span>
                </div>
              </div>
              
              {portfolio.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 16px', color: '#4a5568' }}>
                  <PieChart size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <p style={{ fontSize: '14px' }}>No stocks in portfolio</p>
                  <p style={{ fontSize: '12px', marginTop: '4px' }}>Start trading to build your portfolio</p>
                </div>
              ) : (
                <div>
                  {portfolio.map((holding, index) => (
                    <div key={index} className="portfolio-item fade-in">
                      <div>
                        <div className="portfolio-symbol">{holding.symbol}</div>
                        <div className="portfolio-details">Qty: {holding.quantity}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '14px', fontWeight: '600' }}>{formatINR(holding.currentPrice)}</div>
                        <div className="portfolio-details">
                          {formatINR(holding.totalValue)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Transactions */}
            <div className="card">
              <h3>📊 Recent Transactions</h3>
              {transactions.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '30px 16px', color: '#4a5568' }}>
                  <Clock size={40} style={{ margin: '0 auto 12px', opacity: 0.3 }} />
                  <p style={{ fontSize: '14px' }}>No transactions yet</p>
                  <p style={{ fontSize: '12px', marginTop: '4px' }}>Your trading history will appear here</p>
                </div>
              ) : (
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {transactions.slice(0, 10).map((transaction, index) => (
                    <div key={index} className="transaction-item fade-in">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className={`transaction-type ${
                          transaction.type === 'BUY' ? 'transaction-buy' : 'transaction-sell'
                        }`}>
                          {transaction.type}
                        </span>
                        <div>
                          <div style={{ fontWeight: '600', fontSize: '13px' }}>{transaction.quantity} {transaction.symbol}</div>
                          <div style={{ fontSize: '11px', color: '#666' }}>
                            {new Date(transaction.timestamp).toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: '600', fontSize: '13px' }}>{formatINR(transaction.total)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)' }}>
            <SectorRecommendations onSelectStock={handleStockSelect} />
          </div>
        )}
      </div>

      {/* Stock Detail Modal */}
      {showDetailModal && stockData && recommendation && (
        <StockDetailModal
          symbol={symbol}
          stockData={stockData}
          recommendation={recommendation}
          onClose={() => setShowDetailModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
