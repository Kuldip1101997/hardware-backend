const mongoose = require("mongoose");
const SuperCategory = mongoose.model("SuperCategory");
const response = require("./../responses");

module.exports = {
    createSuperCategory: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.posted_by = req.user.id;
            let cat = new SuperCategory(payload);
            await cat.save();
            return response.ok(res, { message: 'Category added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateSuperCategory: async (req, res) => {
        try {
            const payload = req?.body || {};
            let category = await SuperCategory.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getSuperCategory: async (req, res) => {
        try {
            let category = await SuperCategory.find();
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteSuperCategory: async (req, res) => {
        try {
            await SuperCategory.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getSuperCategoryById: async (req, res) => {
        console.log(req)
        try {
            let category = await SuperCategory.findById(req?.params?.id);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },
}