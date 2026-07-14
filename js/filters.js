// =========================================
// RSI FILTERS
// =========================================

let currentFilteredCoins = [];

function applyRSIFilter() {

    const minInput = document.getElementById("minRSI");
    const maxInput = document.getElementById("maxRSI");

    const minRSI =
        minInput.value === ""
            ? 0
            : Number(minInput.value);

    const maxRSI =
        maxInput.value === ""
            ? 100
            : Number(maxInput.value);

    const timeframe =
        intervalMap[
            document.getElementById("timeframe").value
        ];

    const visibleCoins = [];

    const rows = document.querySelectorAll("#coinTable tr");

    rows.forEach((row, index) => {

        const badge = row.querySelector(".rsi-value");

        if (!badge) return;

        const value = parseFloat(badge.textContent);

        if (isNaN(value)) return;

        if (value >= minRSI && value <= maxRSI) {

            row.style.display = "";

            visibleCoins.push(allCoins[index]);

        }

        else {

            row.style.display = "none";

        }

    });

    currentFilteredCoins = visibleCoins;

    document.getElementById("showingCoins").textContent =
        visibleCoins.length;

}

// =========================================
// CLEAR FILTER
// =========================================

function clearRSIFilter() {

    document.getElementById("minRSI").value = "";

    document.getElementById("maxRSI").value = "";

    const rows = document.querySelectorAll("#coinTable tr");

    rows.forEach((row) => {

        row.style.display = "";

    });

    currentFilteredCoins = [];

    document.getElementById("showingCoins").textContent =
        allCoins.length;

}

// =========================================
// INITIALIZE FILTERS
// =========================================

function initializeFilters() {

    document
        .getElementById("applyFilter")
        .addEventListener("click", applyRSIFilter);

    document
        .getElementById("clearFilter")
        .addEventListener("click", clearRSIFilter);

}