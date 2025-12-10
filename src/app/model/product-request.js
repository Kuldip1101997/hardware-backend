'use strict';

const mongoose = require('mongoose');
const productrequestchema = new mongoose.Schema({
    // category: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "Category",
    // }],
    productDetail: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
            },
            image: [{
                type: String,
            }],
            color: {
                type: String
            },
            size: {
                type: String
            },
            total: {
                type: Number
            },
            qty: {
                type: Number
            },
            price: {
                type: Number
            },
            status: {
                type: String,
                default: 'Pending'
            },
            seller_id: {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                },
            },
        }
    ],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    shiping_address: {
        type: Object,
    },
    shiping_charge: {
        type: Object,
    },
    total: {
        type: Number
    },
    delivery_fee: {
        type: Number
    },
    orderId: {
        type: String
    },
    payment_type: {
        type: String,
    },
    coupon_code: {
        type: String
    },
    coupon_discount: {
        type: Number
    },
    coupon: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Coupon",
    },
    status: {
        type: String,
        default: 'Pending'
    },
    gst_request: {
        type: Boolean,
        default: false
    },
    gst_number: {
        type: String,
    },
    legal_name: {
        type: String,
    },
    main_total: {
        type: Number
    },
}, {
    timestamps: true
});

productrequestchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('ProductRequest', productrequestchema);