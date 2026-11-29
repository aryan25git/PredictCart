const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const aiStatus = document.getElementById("aiStatus");
const results = document.getElementById("results");
let previousQuery = "";
let queryRevision = 0;
let searchRequestId = 0;
let previousIntent = null;
let wishlistItems = JSON.parse(localStorage.getItem("wishlistItems")) || [];
const products = [
    {
        name: "Minimal White Sneakers",
        category: "shoes sneakers white",
        price: 2499,
        image: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600",
        description: "Everyday comfort with a clean white design."
    },
    {
        name: "Classic Black Sneakers",
        category: "shoes sneakers black",
        price: 2999,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600",
        description: "Classic black style for everyday wear."
    },
    {
        name: "Premium Smart Watch",
        category: "watch smartwatch",
        price: 3999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
        description: "Smart features with a modern look."
    },
    {
        name: "Urban Everyday Backpack",
        category: "bag backpack",
        price: 1999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "A practical companion for everyday journeys."
    },
    {
        name: "Premium Laptop",
        category: "laptop computer",
        price: 49999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        description: "Designed for productivity and creativity."
    },
    {
        name: "Minimal Casual Shirt",
        category: "shirt tshirt clothing",
        price: 1499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        description: "Simple design, effortless everyday style."
    },
    {
        name: "Blue Denim Jeans",
        category: "jeans pants clothing denim",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
        description: "Classic denim for everyday outfits."
    },
    {
        name: "Black Hoodie",
        category: "hoodie sweatshirt clothing black",
        price: 2199,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
        description: "Comfortable hoodie for cool days."
    },
    {
        name: "Running Sports Shoes",
        category: "shoes sports running",
        price: 2799,
        image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600",
        description: "Lightweight shoes for running and workouts."
    },
    {
    name: "Red Running Shoes",
    category: "shoes sports running red",
    price: 2699,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    description: "Bold red running shoes for everyday style and workouts."
   },
    {
        name: "Leather Wallet",
        category: "wallet leather accessories",
        price: 999,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
        description: "Compact wallet with a timeless design."
    },
    {
        name: "Wireless Headphones",
        category: "headphones audio electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        description: "Enjoy music with a comfortable fit."
    },
    {
        name: "Classic Sunglasses",
        category: "sunglasses eyewear accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600",
        description: "Stylish sunglasses for everyday wear."
    },
    {
        name: "Travel Duffel Bag",
        category: "bag travel duffel luggage",
        price: 2299,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
        description: "Spacious bag for travel and gym."
    },
    {
        name: "Mechanical Keyboard",
        category: "keyboard computer electronics",
        price: 3499,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
        description: "A mechanical keyboard for productivity."
    },
    {
        name: "Classic White T-Shirt",
        category: "tshirt shirt clothing white",
        price: 799,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
        description: "Soft cotton T-shirt with a minimal look."
    },
    {
        name: "Casual Brown Jacket",
        category: "jacket clothing brown",
        price: 3499,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
        description: "A stylish jacket for casual outings."
    },
    {
        name: "Fitness Band",
        category: "watch fitness band smartwatch",
        price: 1999,
        image: "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?w=600",
        description: "Track daily activity with a sporty design."
    },
    {
        name: "Casual Cotton Shorts",
        category: "shorts clothing cotton",
        price: 899,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600",
        description: "Comfortable shorts for relaxed days."
    },
    {
        name: "Gaming Mouse",
        category: "mouse gaming computer electronics",
        price: 1599,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
        description: "Precision mouse for work and gaming."
    },
    {
        name: "Classic Grey Sweatshirt",
        category: "sweatshirt clothing grey",
        price: 1699,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600",
        description: "Soft sweatshirt for everyday comfort."
    }
];

let cartCount = 0;
let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
let lastSearchResults = [];
async function searchProducts(query) {
    const currentRequestId = ++searchRequestId;
    const search = query.toLowerCase().trim();

    if (previousQuery && previousQuery !== search) {
        queryRevision++;
        console.log("Query revised:", {
            previous: previousQuery,
            current: search,
            revision: queryRevision
        });
    }

    previousQuery = search;

    if (!search) {
        results.innerHTML = `<p class="welcome">Please enter a product to search.</p>`;
        console.log("Empty search query.");
        return;
    }

    if (search.length < 2) {
        results.innerHTML = `<p class="welcome">Type at least 2 characters to search.</p>`;
        console.log("Search query too short.");
        return;
    }

    let aiIntent = null;

    try {
        const response = await fetch("https://predict-cart-ulb9.vercel.app/api/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ query })
        });

        const data = await response.json();

        if (currentRequestId !== searchRequestId) return;

        if (!response.ok) {
            throw new Error("API request failed");
        }

        aiIntent = data.intent || null;

        if (aiIntent) {
            let confidence = 0.30;

            if (aiIntent.category) confidence += 0.30;
            if (aiIntent.color) confidence += 0.15;
            if (aiIntent.max_budget) confidence += 0.15;

            confidence = Math.min(confidence, 1);

            aiIntent.confidence = confidence;

            aiIntent.confidenceLevel =
                confidence >= 0.75 ? "HIGH" :
                confidence >= 0.45 ? "MEDIUM" :
                "LOW";

            aiIntent.decision =
                aiIntent.confidenceLevel === "HIGH" ? "COMMIT" :
                aiIntent.confidenceLevel === "MEDIUM" ? "REFINE" :
                "WAIT";
        }

        previousIntent = aiIntent;

        console.log("PredictCart AI Intent:", aiIntent);

    } catch (error) {
        console.log("AI connection failed:", error.message);
    }

    if (currentRequestId !== searchRequestId) return;

    const normalizedSearch = search.replace(/[^\w\s]/g, " ");

    const stopWords = [
        "i", "want", "need", "show", "me", "find", "please",
        "the", "a", "an", "for", "to", "buy", "looking",
        "under", "below", "less", "than", "rupees"
    ];

    const words = normalizedSearch.split(/\s+/).filter(word =>
        !stopWords.includes(word) && !/^\d+$/.test(word)
    );

    const priceMatch = normalizedSearch.match(
        /(?:under|below|less than|budget|within|upto|up to|maximum|max|₹|rs|rupees)?\s*(\d{3,})/i
    );

    const maxPrice = aiIntent?.max_budget ??
        (priceMatch ? Number(priceMatch[1]) : Infinity);

    const colorWords = [
        "white", "black", "red", "blue", "green",
        "yellow", "pink", "purple", "orange", "brown",
        "gray", "grey", "beige", "navy", "gold", "silver"
    ];

    const requestedColor =
        aiIntent?.color || words.find(word => colorWords.includes(word));

    const categoryGroups = {
        shoes: ["shoes", "sneakers", "running", "sports"],
        shirt: ["shirt", "tshirt"],
        watch: ["watch", "smartwatch", "fitness", "band"],
        bag: ["bag", "backpack", "duffel", "travel"],
        laptop: ["laptop", "computer"],
        jeans: ["jeans", "pants", "denim"],
        hoodie: ["hoodie", "sweatshirt"],
        jacket: ["jacket"],
        headphones: ["headphones"],
        phone: ["phone", "mobile"],
        wallet: ["wallet"],
        sunglasses: ["sunglasses"],
        keyboard: ["keyboard"],
        mouse: ["mouse"],
        shorts: ["shorts"],
        sweatshirt: ["sweatshirt"]
    };

    const aiCategory = aiIntent?.category?.toLowerCase();

    const requestedCategory =
        (aiCategory && aiCategory !== "general" ? aiCategory : null) ||
        words.find(word =>
            Object.keys(categoryGroups).includes(word) ||
            Object.values(categoryGroups).some(group => group.includes(word))
        );

    const matchedCategoryGroup = requestedCategory
        ? Object.values(categoryGroups).find(group =>
            group.includes(requestedCategory)
        ) || categoryGroups[requestedCategory] || [requestedCategory]
        : null;

    const requestedPurpose = aiIntent?.purpose?.toLowerCase();

    console.log("AI Intent:", aiIntent);
    console.log("Requested Color:", requestedColor);
    console.log("Matched Category:", matchedCategoryGroup);
    console.log("Requested Purpose:", requestedPurpose);
    console.log("Words:", words);
    console.log("Max Price:", maxPrice);
    const matchedProducts = products.filter(product => {
        const searchableText = (
            product.name + " " +
            product.category + " " +
            product.description
        ).toLowerCase();

        const productCategory = product.category.toLowerCase();
        const productName = product.name.toLowerCase();

        const matchesColor = !requestedColor ||
            productCategory.split(/\s+/).includes(requestedColor) ||
            productName.includes(requestedColor);

        const matchesCategory = !matchedCategoryGroup ||
            matchedCategoryGroup.some(word =>
                productCategory.split(/\s+/).includes(word) ||
                productName.includes(word)
            );

        const matchesPurpose = !requestedPurpose ||
            searchableText.includes(requestedPurpose);

        const matchesPrice = product.price <= maxPrice;

        const matchesKeywords = !requestedCategory && !requestedColor &&
            !requestedPurpose
            ? words.some(word => searchableText.includes(word))
            : true;

        return matchesColor &&
            matchesCategory &&
            matchesPurpose &&
            matchesPrice &&
            matchesKeywords;
    });

    if (currentRequestId !== searchRequestId) return;

    let confidenceHTML = "";

    if (aiIntent?.confidenceLevel) {
        confidenceHTML = `
            <div class="ai-filters">
                <p>🤖 PredictCart AI Confidence:
                    <strong>${aiIntent.confidenceLevel}</strong>
                    (${Math.round(aiIntent.confidence * 100)}%)
                </p>
            </div>
        `;
    }

    if (aiStatus) {
        aiStatus.innerHTML = "";
    }

    if (matchedProducts.length === 0) {
        lastSearchResults = [];

        results.innerHTML = `
            ${confidenceHTML}
            <div class="welcome">
                <h3>No matching products found 😕</h3>
                <p>Try a different product, color or budget.</p>
                <div class="ai-filters">
                    <p><strong>AI understood your request:</strong></p>
                    <p>Category: ${aiIntent?.category || "Not detected"}</p>
                    <p>Color: ${aiIntent?.color || "Not detected"}</p>
                    <p>Budget: ${maxPrice !== Infinity ? "₹" + maxPrice : "Not specified"}</p>
                </div>
            </div>
        `;
        return;
    }

    lastSearchResults = matchedProducts;

    results.innerHTML = `
        ${confidenceHTML}

        <div class="ai-decision">
            <p>🧠 AI Decision:
                <strong>${aiIntent?.decision || "WAIT"}</strong>
            </p>
            <p>
                ${
                    aiIntent?.decision === "COMMIT"
                        ? "Great! I understood your shopping intent."
                        : aiIntent?.decision === "REFINE"
                        ? "I'm narrowing down your preferences."
                        : "Here are the products matching your search."
                }
            </p>
        </div>

        <div class="product-heading">
            <h3>Results for "${escapeHTML(query)}"</h3>
            <p>${matchedProducts.length} products found</p>
        </div>

        <div class="product-grid">
            ${matchedProducts.map((product, index) => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy">

                        <span class="product-label">PREDICTCART PICK</span>

                        <button class="wishlist-btn"
                            onclick="toggleWishlist(${index}, this)">
                            ♡
                        </button>
                    </div>

                    <div class="product-info">
                        <p class="product-category">
                            ${escapeHTML(product.category.split(" ")[0].toUpperCase())}
                        </p>

                        <h3>${escapeHTML(product.name)}</h3>

                        <p class="product-description">
                            ${escapeHTML(product.description)}
                        </p>

                        <div class="product-bottom">
                            <span class="product-price">
                                ₹${product.price.toLocaleString("en-IN")}
                            </span>

                            <button class="add-cart"
                                onclick="addToCart(${index})">
                                Add +
                            </button>
                        </div>
                    </div>
                </div>
            `).join("")}
        </div>

        <p class="cart-status" id="cartStatus">
            Your cart: ${cartCount} items
        </p>
    `;
}
function addToCart(index) {
    const product = lastSearchResults[index];

    if (!product) return;

    cartItems.push(product);
    cartCount = cartItems.length;

    const status = document.getElementById("cartStatus");

    if (status) {
        status.innerText = `Your cart: ${cartCount} items`;
    }

    renderCart();
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
    alert(`${product.name} added to cart!`);
}

function renderCart() {
    const cartList = document.getElementById("cartList");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartList || !cartTotal) return;

    if (cartItems.length === 0) {
        cartList.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.innerText = "Total: ₹0";
        return;
    }

    cartList.innerHTML = cartItems.map((item, index) => `
        <div class="cart-item">
            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>₹${item.price.toLocaleString("en-IN")}</p>
            </div>
            <button onclick="removeFromCart(${index})">Remove</button>
        </div>
    `).join("");

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    cartTotal.innerText = `Total: ₹${total.toLocaleString("en-IN")}`;
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    cartCount = cartItems.length;

    renderCart();
    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    const status = document.getElementById("cartStatus");

    if (status) {
        status.innerText = `Your cart: ${cartCount} items`;
    }
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, function(char) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return replacements[char];
    });
}

searchBtn.addEventListener("click", function() {
    searchProducts(searchInput.value);
});
let searchTimer;

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        clearTimeout(searchTimer);
        searchProducts(searchInput.value);
    }
});

searchInput.addEventListener("input", () => {
    searchRequestId++;
    const query = searchInput.value.trim();
if (aiStatus) {
    aiStatus.innerHTML = query.length >= 3
        ? "🤖 AI is analyzing your shopping intent..."
        : "";
}
    clearTimeout(searchTimer);

    if (query === "") {
        results.innerHTML = `
            <p class="welcome">Discover products with PredictCart.</p>
        `;
        return;
    }
if (query.length > 0 && query.length < 3) {
    results.innerHTML = `
        <div class="welcome">
            <p>🔮 Keep typing... PredictCart starts AI search at 3 characters.</p>
        </div>
    `;
}
    if (query.length < 3) {
        return;
    }
results.innerHTML = `
    <div class="welcome">
        <p>🔮 PredictCart is preparing your results...</p>
    </div>
`;
    searchTimer = setTimeout(() => {
        searchProducts(query);
    }, 700);
});

function quickSearch(query) {
    searchInput.value = query;
    searchProducts(query);
}
// AUTH MODAL FUNCTIONS

const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authSubtitle = document.getElementById("authSubtitle");
const authName = document.getElementById("authName");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");

function openLogin() {
    authModal.style.display = "flex";

    authTitle.innerText = "Welcome Back";
    authSubtitle.innerText = "Login to your AgentX account";
    authName.style.display = "none";
    authName.required = false;
    authSubmit.innerText = "Login";

    authSwitch.innerHTML = `
        Don't have an account?
        <span onclick="openSignup()">Sign Up</span>
    `;
}

function openSignup() {
    authModal.style.display = "flex";

    authTitle.innerText = "Create Account";
    authSubtitle.innerText = "Join PredictCart today";
    authName.style.display = "block";
    authName.required = true;
    authSubmit.innerText = "Sign Up";

    authSwitch.innerHTML = `
        Already have an account?
        <span onclick="openLogin()">Login</span>
    `;
}

function closeAuth() {
    authModal.style.display = "none";
}

authModal.addEventListener("click", function(event) {
    if (event.target === authModal) {
        closeAuth();
    }
});

document.getElementById("authForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const userName = authName.value.trim();

    if (authName.style.display !== "none" && userName) {
        localStorage.setItem("agentxUser", userName);
        alert("Account created successfully!");
    } else {
        alert("Login demo successful!");
    }

    closeAuth();
});
// WISHLIST FUNCTION

function toggleWishlist(index, button) {
    const product = lastSearchResults[index];

    if (!product) return;

    const exists = wishlistItems.some(
        item => item.name === product.name
    );

    if (exists) {
        wishlistItems = wishlistItems.filter(
            item => item.name !== product.name
        );

        button.innerHTML = "♡";
        button.style.color = "#222";

        alert("Removed from Wishlist!");
        renderWishlist();

    } else {
        wishlistItems.push(product);

        button.innerHTML = "♥";
        button.style.color = "#e63946";

        alert("Added to Wishlist!");
        renderWishlist();
    }
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
 }
// RENDER WISHLIST

function renderWishlist() {
    const wishlistList = document.getElementById("wishlistList");
    if (!wishlistList) return;

    if (wishlistItems.length === 0) {
        wishlistList.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    wishlistList.innerHTML = wishlistItems.map(item => `
        <div class="wishlist-item">
            <img src="${item.image}" alt="${escapeHTML(item.name)}">
            <div>
                <h3>${escapeHTML(item.name)}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeWishlistItem('${item.name}')">
                    Remove
                </button>
            </div>
        </div>
    `).join("");
}
function removeWishlistItem(name) {
    wishlistItems = wishlistItems.filter(
        item => item.name !== name
    );

    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
    renderWishlist();
}

renderWishlist();
renderCart();

function showUserGreeting() {
    const userName = localStorage.getItem("agentxUser");
    const greeting = document.getElementById("userGreeting");

    if (userName && greeting) {
        greeting.innerText = "Hi, " + userName;
    }
}

showUserGreeting();

function logoutUser() {
    localStorage.removeItem("agentxUser");
    location.reload();
}