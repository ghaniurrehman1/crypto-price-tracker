// =========================================
// Search Coins
// =========================================

function initializeSearch() {

    const searchInput = document.getElementById("search");

    searchInput.addEventListener("input", () => {

        const searchText = searchInput.value
            .trim()
            .toLowerCase();

        const filteredCoins = allCoins.filter((coin) => {

            return (

                coin.name.toLowerCase().includes(searchText) ||

                coin.symbol.toLowerCase().includes(searchText)

            );

        });

        displayCoins(filteredCoins);

        updateStats(filteredCoins);

        const timeframe = document.getElementById("timeframe").value;

        loadRSI(filteredCoins, intervalMap[timeframe]);

    });

}