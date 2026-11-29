require("dotenv").config();

const REZOLVE_BASE_URL = "https://ace.authoritas.com/api/v1";

async function rezolveLookup(query) {
    const apiKey = process.env.REZOLVE_API_KEY?.replace(/[\r\n]/g, "").trim();

    if (!apiKey) {
        throw new Error("Rezolve API key missing");
    }

    const response = await fetch(
        `${REZOLVE_BASE_URL}/enrichment/lookup?q=${encodeURIComponent(query)}`,
        {
            headers: {
                Authorization: "Bearer " + apiKey
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Rezolve API error: ${response.status}`);
    }

    return await response.json();
}

module.exports = { rezolveLookup };
