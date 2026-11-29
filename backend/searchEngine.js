const products = require("./products");
const filterProducts = require("./filters");

function searchProducts(intent) {

    // Step 1: Strict filtering
    const eligibleProducts = filterProducts(products, intent);

    // Step 2: Smart relevance ranking
    return eligibleProducts.map(product => {
        let score = 0;

        const name = String(product.name || "").toLowerCase();
        const purpose = String(product.purpose || "").toLowerCase();
        const description = String(product.description || "").toLowerCase();
        const category = String(product.category || "").toLowerCase();

        // Category relevance
        if (intent.category) {
            const searchedCategory = intent.category.toLowerCase();

            if (category === searchedCategory) {
                score += 30;
            } else if (category.includes(searchedCategory)) {
                score += 20;
            } else if (name.includes(searchedCategory)) {
                score += 10;
            }
        }

        // Purpose relevance
        if (intent.purpose) {
            const searchedPurpose = intent.purpose.toLowerCase();

            if (purpose.includes(searchedPurpose)) {
                score += 25;
            } else if (description.includes(searchedPurpose)) {
                score += 10;
            }
        }

        // Keyword relevance
        if (Array.isArray(intent.keywords)) {
            intent.keywords.forEach(keyword => {
                const word = String(keyword).toLowerCase();

                if (word && name.includes(word)) {
                    score += 10;
                } else if (word && description.includes(word)) {
                    score += 5;
                }
            });
        }

        // Color relevance
        if (intent.color) {
            const color = String(product.color || "").toLowerCase();

            if (color.includes(intent.color.toLowerCase())) {
                score += 10;
            }
        }

        return {
            ...product,
            score
        };
    })
    .sort((a, b) => b.score - a.score);
}

module.exports = searchProducts;