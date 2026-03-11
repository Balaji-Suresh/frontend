// Currency formatting for INR
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Number formatting for Indian numbering system
export const formatIndianNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

// Mock Indian market data (in real app, fetch from NSE API)
export const getIndianMarketData = () => {
  return {
    nifty50: {
      value: 21737.60,
      change: 145.20,
      changePercent: 0.67,
      isPositive: true
    },
    bankNifty: {
      value: 46825.35,
      change: -89.45,
      changePercent: -0.19,
      isPositive: false
    },
    sensex: {
      value: 72240.26,
      change: 234.12,
      changePercent: 0.33,
      isPositive: true
    }
  };
};

// Popular Indian stocks
export const indianStocks = [
  'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'HINDUNILVR.NS',
  'ICICIBANK.NS', 'KOTAKBANK.NS', 'BHARTIARTL.NS', 'ITC.NS', 'SBIN.NS',
  'ASIANPAINT.NS', 'MARUTI.NS', 'BAJFINANCE.NS', 'HCLTECH.NS', 'WIPRO.NS'
];

// Convert USD to INR (mock rate - in real app, fetch live rates)
export const convertUSDToINR = (usdAmount: number): number => {
  const exchangeRate = 83.25; // Mock exchange rate
  return usdAmount * exchangeRate;
};

// Format percentage change
export const formatPercentage = (percent: number): string => {
  const sign = percent >= 0 ? '+' : '';
  return `${sign}${percent.toFixed(2)}%`;
};

// Get color class based on value change
export const getChangeColor = (change: number): string => {
  return change >= 0 ? 'positive' : 'negative';
};

// Mock function to get Indian stock price (in real app, integrate with NSE/BSE API)
export const getIndianStockPrice = async (symbol: string): Promise<any> => {
  // Mock data - replace with actual API call
  const mockPrices: { [key: string]: any } = {
    'RELIANCE.NS': { price: 2456.75, change: 23.45, changePercent: 0.96 },
    'TCS.NS': { price: 3678.90, change: -12.30, changePercent: -0.33 },
    'HDFCBANK.NS': { price: 1543.20, change: 8.75, changePercent: 0.57 },
    'INFY.NS': { price: 1456.80, change: 15.60, changePercent: 1.08 },
    'ICICIBANK.NS': { price: 987.45, change: -5.25, changePercent: -0.53 },
    'HINDUNILVR.NS': { price: 2234.60, change: 12.80, changePercent: 0.58 },
    'KOTAKBANK.NS': { price: 1876.30, change: -8.90, changePercent: -0.47 },
    'BHARTIARTL.NS': { price: 876.45, change: 4.20, changePercent: 0.48 },
    'ITC.NS': { price: 456.75, change: 2.35, changePercent: 0.52 },
    'SBIN.NS': { price: 634.80, change: -3.45, changePercent: -0.54 }
  };

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockPrices[symbol] || { price: 1000, change: 0, changePercent: 0 });
    }, 100);
  });
};