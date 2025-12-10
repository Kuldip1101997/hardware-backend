'use strict';

const mongoose = require('mongoose');
const superCategorySchema = new mongoose.Schema({
    name: {
        type: String,
    },
}, {
    timestamps: true
});

superCategorySchema.set('toJSON', {
    getters: true,
    virtuals: false,
    transform: (doc, ret, options) => {
        delete ret.__v;
        return ret;
    }
});

module.exports = mongoose.model('SuperCategory', superCategorySchema);