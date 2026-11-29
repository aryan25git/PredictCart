const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    purpose: {
        type: String,
        default: ""
    },
    description: {
        type: String,
        default: ""
    }
});

module.exports = mongoose.model("Product", productSchema);