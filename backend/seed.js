require("dotenv").config();
const connectDB = require("./database");
const Product = require("./Product");
const products = require("./products");

async function seedProducts() {
    try {
        await connectDB();

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Products saved to MongoDB successfully!");
        process.exit();
    } catch (error) {
        console.error("Error saving products:", error);
        process.exit(1);
    }
}

seedProducts();