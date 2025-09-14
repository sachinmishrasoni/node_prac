const { Schema, default: mongoose } = require("mongoose");

// Scema
const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    discountPercentage: {
        type: Number,
        min: [0, 'Discount Percentage is lower.'],
        max: [100, 'Discount Percentage is higher.']
    },
    rating: {
        type: Number,
        min: [0, 'Not Valid Rating.'],
        max: [5, 'Above the Rating.']
    },
    stock: {
        type: Number,
        required: true
    },
    brand: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    thumbnail: {
        type: String,
        required: true
    },
    image: [String]
});

exports.Product = mongoose.model('Product', productSchema);