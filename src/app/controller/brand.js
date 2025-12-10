const mongoose = require("mongoose");
const Brand = mongoose.model("Brand");
const response = require("./../responses");
const mailNotification = require("../services/mailNotification");



module.exports = {

    createBrand: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.posted_by = req.user.id;
            let cat = new Brand(payload);
            await cat.save();
            return response.ok(res, { message: 'Brand added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getBrand: async (req, res) => {
        try {
            let brand = await Brand.find();
            return response.ok(res, brand);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getBrandById: async (req, res) => {
        try {
            let brand = await Brand.findById(req?.params?.id);
            return response.ok(res, brand);
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateBrand: async (req, res) => {
        try {
            const payload = req?.body || {};
            let brand = await Brand.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, brand);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteBrand: async (req, res) => {
        try {
            await Brand.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteAllBrand: async (req, res) => {
        try {
            const newid = req.body.Brand.map(f => new mongoose.Types.ObjectId(f))
            await Brand.deleteMany({ _id: { $in: newid } });
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

};