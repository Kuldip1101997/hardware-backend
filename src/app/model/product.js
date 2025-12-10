'use strict';

const mongoose = require('mongoose');
const productchema = new mongoose.Schema({
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
    },
    brand: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Brand",
    },
    brandName: {
        type: String,
    },
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    categoryName: {
        type: String,
    },
    gender: {
        type: String,
    },
    name: {
        type: String,
    },
    image: {
        type: String,
    },
    short_description: {
        type: String,
    },
    long_description: {
        type: String,
    },
    price: {
        type: Number,
    },
    offer: {
        type: Number,
    },
    pieces: {
        type: Number,
    },
    sold_pieces: {
        type: Number,
        default: 0
    },
    varients: {
        type: [],
    },
    decoration_method: [],
    decoration_location: [],
    minQuantity: {
        type: Number
    },
    parameter_type: {
        type: String
    },
    price_slot: [],
    is_top: {
        type: Boolean,
        default: false
    },
    is_new: {
        type: Boolean,
        default: false
    },
    sponsered: {
        type: Boolean
    },
    country_of_origin: {
        type: String
    },
    shelf_life: {
        type: String
    },
    manufacturer_name: {
        type: String
    },
    manufacturer_address: {
        type: String
    },
    attributes: {
        type: Array,
        default: []
    },
    quantity: {
        type: Number
    },
    stock: {
        type: Number
    },
    discount_type: {
        type: String,
    },
    recommended: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
    }],
}, {
    timestamps: true
});

productchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Product', productchema);