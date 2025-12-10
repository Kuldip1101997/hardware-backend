'use strict';

const mongoose = require('mongoose');
const categorySchema = new mongoose.Schema({
    name: {
        type: String,
    },
    image: {
        type: String
    },
    parameter_type: {
        type: String
    },
    popular: {
        type: Boolean,
        default: false
    },
    color_available: {
        type: Boolean,
        default: false
    },
    attributes: {
        type: Array,
        default: []
    },
    super_categories: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SuperCategory",
    },
    rank: {
        type: Number,
    },
    banner: {
        type: Array,
        default: []
    },
}, {
    timestamps: true
});

categorySchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Category', categorySchema);