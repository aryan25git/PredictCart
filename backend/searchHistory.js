const searchHistory = [];
const MAX_HISTORY = 50;

function addSearch(query, intent, resultsCount) {
    const entry = {
        id: Date.now(),
        query,
        intent,
        resultsCount,
        timestamp: new Date().toISOString()
    };

    searchHistory.unshift(entry);

    if (searchHistory.length > MAX_HISTORY) {
        searchHistory.pop();
    }

    return entry;
}

function getHistory() {
    return searchHistory;
}

function clearHistory() {
    searchHistory.length = 0;
    return { message: "Search history cleared" };
}

module.exports = {
    addSearch,
    getHistory,
    clearHistory
};