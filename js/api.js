// =========================================
// CoinGecko API
// =========================================

const API_URL =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false";

async function fetchCoins() {
  try {

    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch data.");
    }

    const data = await response.json();


    return data;

  } catch (error) {

    console.error(error);

    return [];

  }
}