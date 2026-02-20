const axios = require('axios');

const BASE_URL = 'https://api.coingecko.com/api/v3';

// Map common symbols to CoinGecko IDs
const coinMap = {
  btc: 'bitcoin',
  eth: 'ethereum',
  bnb: 'binancecoin',
  sol: 'solana',
  xrp: 'ripple',
  ada: 'cardano',
  doge: 'dogecoin',
  usdt: 'tether',
  ton: 'the-open-network',
  // add more as needed
};

async function getCryptoPrice(symbol) {
  const coinId = coinMap[symbol.toLowerCase()];

  if (!coinId) {
    return null; // coin not found in our map
  }

  const response = await axios.get(`${BASE_URL}/simple/price`, {
    params: {
      ids: coinId,
      vs_currencies: 'usd',
      include_24hr_change: true,
      include_market_cap: true,
    },
  });

  const data = response.data[coinId];

  return {
    name: coinId.charAt(0).toUpperCase() + coinId.slice(1),
    symbol: symbol.toUpperCase(),
    price: data.usd,
    change24h: data.usd_24h_change,
    marketCap: data.usd_market_cap,
  };
}

module.exports = { getCryptoPrice };