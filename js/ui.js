// =========================================
// Render Coin Table
// =========================================

function displayCoins(coins) {

    const table = document.getElementById("coinTable");

    table.innerHTML = "";

    coins.forEach((coin) => {

        const row = document.createElement("tr");

        row.dataset.symbol = coin.symbol.toUpperCase();

        const change = coin.price_change_percentage_24h ?? 0;
        const price = coin.current_price ?? 0;
        const marketCap = coin.market_cap ?? 0;
        const rank = coin.market_cap_rank ?? "-";

        let changeClass = "neutral";
        let changeArrow = "";

        if (change > 0) {
            changeClass = "positive";
            changeArrow = "▲";
        } else if (change < 0) {
            changeClass = "negative";
            changeArrow = "▼";
        }

        row.innerHTML = `

            <td>

                <div class="rank">

                    ${rank}

                </div>

            </td>

            <td>

                <div class="coin-info">

                    <img
                        src="${coin.image}"
                        class="coin-logo"
                        alt="${coin.name}"
                    >

                    <div>

                        <div class="coin-name">

                            ${coin.name}

                        </div>

                        <div class="coin-symbol">

                            ${coin.symbol.toUpperCase()}

                        </div>

                    </div>

                </div>

            </td>

            <td class="price">

                $${Number(price).toLocaleString()}

            </td>

            <td class="market-cap">

                $${Number(marketCap).toLocaleString()}

            </td>

            <td>

                <span class="${changeClass}">

                    ${changeArrow}
                    ${Number(change).toFixed(2)}%

                </span>

            </td>

            <td>

                <span
                    class="rsi-value rsi-loading"
                    data-symbol="${coin.symbol.toUpperCase()}">

                    Loading...

                </span>

            </td>

        `;

        table.appendChild(row);

    });

}
// =========================================
// Dashboard Statistics
// =========================================

function updateStats(coins) {

    document.getElementById("totalCoins").textContent = coins.length;

    document.getElementById("showingCoins").textContent = coins.length;

    document.getElementById("lastUpdated").textContent =
        new Date().toLocaleTimeString();

}

// =========================================
// Update One RSI Badge
// =========================================

function updateRSIBadge(symbol, value) {

    const badge = document.querySelector(

        `.rsi-value[data-symbol="${symbol}"]`

    );

    if (!badge) return;

    if (value === null) {

        badge.textContent = "N/A";

        badge.className = "rsi-value rsi-na";

        return;

    }

    badge.textContent = value;

    if (value < 30) {

        badge.className = "rsi-value rsi-low";

    }

    else if (value > 70) {

        badge.className = "rsi-value rsi-high";

    }

    else {

        badge.className = "rsi-value rsi-normal";

    }

}