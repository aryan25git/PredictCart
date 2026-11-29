function filterProducts(products, intent) {
    return products.filter(product => {

        // Strict budget filter
        if (intent.max_budget && Number(product.price) > intent.max_budget) {
            return false;
        }

        // Category filter
        if (intent.category &&
            !product.category.toLowerCase().includes(intent.category.toLowerCase()) &&
            !product.name.toLowerCase().includes(intent.category.toLowerCase())) {
            return false;
        }

        // Color filter
        if (intent.color &&
            !product.color.toLowerCase().includes(intent.color.toLowerCase())) {
            return false;
        }

        // Purpose filter (running, formal, casual)
        if (intent.purpose) {
            const searchPurpose = intent.purpose.toLowerCase();
            const name = product.name.toLowerCase();
            const description = product.description.toLowerCase();
            const productPurpose = product.purpose.toLowerCase();

            if (
                !name.includes(searchPurpose) &&
                !description.includes(searchPurpose) &&
                !productPurpose.includes(searchPurpose)
            ) {
                return false;
            }
        }

        return true;
    });
}

module.exports = filterProducts;