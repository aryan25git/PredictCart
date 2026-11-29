
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

function fallbackIntent(query, previousIntent = null) {
    const text = query.toLowerCase();

    const budgetMatch = text.match(/(?:under|below|less than|upto|up to)\s*₹?\s*(\d+)/);

    const colors = ["black", "white", "red", "blue", "green", "grey", "gray", "brown"];
    const detectedColor = colors.find(c => text.includes(c)) || null;

    let detectedCategory = null;

    if (text.includes("shoe") || text.includes("sneaker")) detectedCategory = "shoes";
    else if (text.includes("shirt") || text.includes("t-shirt")) detectedCategory = "shirt";
    else if (text.includes("laptop")) detectedCategory = "laptop";
    else if (text.includes("phone") || text.includes("mobile")) detectedCategory = "phone";
    else if (text.includes("headphone") || text.includes("earphone")) detectedCategory = "electronics";
    else if (text.includes("bag") || text.includes("backpack")) detectedCategory = "bags";

    let detectedPurpose = null;

    if (text.includes("running")) detectedPurpose = "running";
    else if (text.includes("formal")) detectedPurpose = "formal";
    else if (text.includes("casual")) detectedPurpose = "casual";

    return {
        category: detectedCategory || previousIntent?.category || "general",
        color: detectedColor || previousIntent?.color || null,
        max_budget: budgetMatch
            ? Number(budgetMatch[1])
            : previousIntent?.max_budget ?? null,
        purpose: detectedPurpose || previousIntent?.purpose || null
    };
}

async function understandIntent(query, previousIntent = null) {
    console.log("Gemini request started:", query);
    try {
        console.log("Sending request to Gemini...");
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `Previous shopping intent: ${JSON.stringify(previousIntent)}
Current user query: ${query}`,
            config: {
                systemInstruction: `You are PredictCart, an AI shopping assistant.

Extract the shopping intent into JSON with exactly these fields:
category, color, max_budget, purpose.

IMPORTANT RULES:
1. Treat the current query as a continuation of the previous shopping intent when previous intent exists.
2. Preserve previous category, color, max_budget and purpose if the current query does not change them.
3. Update only the fields explicitly changed or newly specified by the user.
4. Do not reset previous values just because the current query contains only a refinement.
5. If there is no previous intent, extract the intent from the current query.
6. category should be "general" only when no category is known.
7. max_budget must be a number or null.
8. Return only valid JSON.`,
                responseMimeType: "application/json",
            },
        });

        const newIntent = JSON.parse(response.text);

        return {
            category: newIntent.category || previousIntent?.category || "general",
            color: newIntent.color || previousIntent?.color || null,
            max_budget: newIntent.max_budget ?? previousIntent?.max_budget ?? null,
            purpose: newIntent.purpose || previousIntent?.purpose || null
        };

    } catch (error) {
        console.log("Gemini unavailable. Using local fallback.");
        return fallbackIntent(query, previousIntent);
    }
}

module.exports = understandIntent;
