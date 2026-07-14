// =========================================
// RSI Cache
// =========================================

const rsiCache = {};

// =========================================
// Calculate RSI(14)
// =========================================

function calculateRSI(closes, period = 14) {

    if (closes.length < period + 1) return null;

    let gains = 0;
    let losses = 0;

    for (let i = 1; i <= period; i++) {

        const change = closes[i] - closes[i - 1];

        if (change >= 0)
            gains += change;
        else
            losses += Math.abs(change);

    }

    let avgGain = gains / period;
    let avgLoss = losses / period;

    for (let i = period + 1; i < closes.length; i++) {

        const change = closes[i] - closes[i - 1];

        const gain = change > 0 ? change : 0;
        const loss = change < 0 ? Math.abs(change) : 0;

        avgGain = ((avgGain * 13) + gain) / 14;
        avgLoss = ((avgLoss * 13) + loss) / 14;

    }

    if (avgLoss === 0)
        return 100;

    const rs = avgGain / avgLoss;

    return Number(
        100 - (100 / (1 + rs))
    ).toFixed(2);

}

// =========================================
// Fetch RSI
// =========================================

async function getRSI(symbol, interval) {

    const cacheKey = `${symbol}_${interval}`;

    if (rsiCache[cacheKey] !== undefined)
        return rsiCache[cacheKey];

    try {

        const response = await fetch(

            `https://api.binance.com/api/v3/klines?symbol=${symbol}USDT&interval=${interval}&limit=100`

        );

        if (!response.ok) {

            rsiCache[cacheKey] = null;

            return null;

        }

        const candles = await response.json();

        if (!Array.isArray(candles)) {

            rsiCache[cacheKey] = null;

            return null;

        }

        const closes = candles.map(candle =>

            parseFloat(candle[4])

        );

        const rsi = calculateRSI(closes);

        rsiCache[cacheKey] = rsi;

        return rsi;

    }

    catch {

        rsiCache[cacheKey] = null;

        return null;

    }

}

// =========================================
// Load RSI
// =========================================

async function loadRSI(coins, interval = "1h") {

    const batchSize = 10;

    for (let i = 0; i < coins.length; i += batchSize) {

        const batch = coins.slice(i, i + batchSize);

        await Promise.all(

            batch.map(async (coin) => {

                const symbol = coin.symbol.toUpperCase();

                const rsi = await getRSI(symbol, interval);

                updateRSIBadge(symbol, rsi);

            })

        );

        // Small delay to avoid Binance rate limits
        await new Promise(resolve => setTimeout(resolve, 250));

    }

}