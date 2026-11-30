require("dotenv").config();

const REZOLVE_BASE_URL = "https://ace.authoritas.com/api/v1";

async function rezolveLookup(query) {
    const apiKey = process.env.REZOLVE_API_KEY?.replace(/[\r\n]/g, "").trim();

    if (!apiKey) {
        throw new Error("Rezolve API key missing");
    }

    const brands = [
        "Nike", "Adidas", "Puma", "Reebok",
        "Apple", "Samsung", "Sony", "OnePlus",
        "HP", "Dell", "Lenovo"
    ];

    const brand = brands.find(b =>
        query.toLowerCase().includes(b.toLowerCase())
    );

    const productName = brand
        ? query.replace(new RegExp(brand, "i"), "").trim()
        : query;

    const body = {
        identifiers: { mpn: productName || query },
        market: "IN"
    };

    if (brand) {
        body.hints = { brand };
    }

    const response = await fetch(
        `${REZOLVE_BASE_URL}/enrichment/lookup`,
        {
            method: "POST",
            headers: {
                Authorization: "Bearer " + apiKey,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        }
    );

    if (!response.ok) {
        throw new Error(`Rezolve API error: ${response.status}`);
    }

    return await response.json();
}

module.exports = { rezolveLookup };