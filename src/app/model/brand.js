'use strict';

const mongoose = require('mongoose');
const brandSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    image: {
        type: String
    },
    description: {
        type: String
    },


}, {
    timestamps: true
});

brandSchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('Brand', brandSchema);