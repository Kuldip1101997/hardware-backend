'use strict';

const mongoose = require('mongoose');
const CouponSchema = new mongoose.Schema({
    coupon_type: {
        type: String,
    },
    coupon_code: {
        type: String,
    },
    product_name: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
    }],
    category: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
    }],
    minimum_shopping: {
        type: Number,
    },
    maximum_discount_amount: {
        type: Number,
    },
    date: {
        type: Date,
    },
    Discount: {
        type: Number,
    },
    discount_type: {
        type: String,
    },
    Visibility: {
        type: Boolean,
        default: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
    user: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }]
}, {
    timestamps: true
});

CouponSchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Coupon', CouponSchema);