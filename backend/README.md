# 🛒 PredictCart — AI-Powered Smart Shopping Search

PredictCart is an AI-powered intelligent shopping search prototype that understands natural-language shopping queries and helps users find relevant products using search intent, category, color, purpose and budget.

## 🚀 Key Features

- **Natural Language Search:** Search products using everyday language.
- **AI Intent Understanding:** Extracts relevant intent from shopping queries.
- **Smart Product Filtering:** Filters products by category, color, purpose and budget.
- **Intent Transparency:** Displays AI intent and confidence information.
- **Search History:** Maintains a record of previous searches.
- **Backend API:** REST API built using Node.js and Express.
- **Database Integration:** MongoDB connectivity.
- **Security:** Helmet middleware, CORS and rate limiting.
- **External Product Enrichment (Rezolve API):**           Integrates an external product-enrichment API to retrieve additional product information when available.

## 🧠 How It Works

1. User enters a natural-language shopping query.
2. AI processes the query and identifies relevant shopping intent.
3. Search engine uses the interpreted intent to filter products.
4. Relevant products are displayed to the user.
5. Search history stores search information.

## 🛠️ Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- AI-based intent processing

## 📂 Project Structure

```text
PredictCart/
├── backend/
├── frontend/
└── README.md
```

## ⚙️ Setup & Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd PredictCart
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Configure your environment variables in `.env`.

### 3. Run Backend

```bash
node server.js
```

Backend runs at:

`http://localhost:3000`

### 4. Run Frontend

Open another terminal:

```bash
cd frontend
python3 -m http.server 5500
```

Open your browser:

`http://localhost:5500`

## 🔍 Example Queries

- black shoes under 3000
- white sneakers under 2000
- black shoes for college under 1500
- headphones

## 🎯 Vision

The vision of PredictCart is to make online shopping search smarter, more intuitive and user-friendly by enabling users to search naturally instead of relying only on traditional filters.

## 👨‍💻 Developer

Developed as an AI-powered intelligent shopping search prototype.

