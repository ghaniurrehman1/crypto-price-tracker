// =========================================
// Global Variables
// =========================================

let allCoins = [];

const intervalMap = {

    "5m": "5m",
    "15m": "15m",
    "30m": "30m",
    "1H": "1h",
    "1D": "1d"

};

// =========================================
// Get Current Timeframe
// =========================================

function getCurrentInterval() {

    return intervalMap[
        document.getElementById("timeframe").value
    ];

}

// =========================================
// Load Dashboard
// =========================================

async function loadDashboard() {

    allCoins = await fetchCoins();

    displayCoins(allCoins);

    updateStats(allCoins);

    // Load RSI in background
    loadRSI(allCoins, getCurrentInterval());

}

// =========================================
// Initialize Application
// =========================================

async function initializeApp() {

    await loadDashboard();

    initializeSearch();

    initializeFilters();

}

// =========================================
// Timeframe Change
// =========================================

document
    .getElementById("timeframe")
    .addEventListener("change", () => {

        document.getElementById("currentTimeframe").textContent =
            document.getElementById("timeframe").value;

        displayCoins(allCoins);

        loadRSI(allCoins, getCurrentInterval());

    });

// =========================================
// Manual Refresh
// =========================================

document
    .querySelector(".refresh-btn")
    .addEventListener("click", async () => {

        const button = document.querySelector(".refresh-btn");

        button.disabled = true;

        button.textContent = "Refreshing...";

        // Clear RSI cache
        for (const key in rsiCache) {

            delete rsiCache[key];

        }

        await loadDashboard();

        button.disabled = false;

        button.textContent = "Refresh";

    });

// =========================================
// Start
// =========================================

initializeApp();