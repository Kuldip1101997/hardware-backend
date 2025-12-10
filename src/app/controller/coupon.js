const mongoose = require("mongoose");
const Coupon = mongoose.model("Coupon");
const response = require("./../responses");

module.exports = {

    createCoupon: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.posted_by = req.user.id;
            let cat = new Coupon(payload);
            await cat.save();
            return response.ok(res, { message: 'Coupon added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateCoupon: async (req, res) => {
        try {
            const payload = req?.body || {};
            let category = await Coupon.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteCoupon: async (req, res) => {
        try {
            await Coupon.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getCoupon: async (req, res) => {
        try {
            let cond = {};
            console.log(req.user.type)
            if (req.user.type === 'USER') {
                cond = {
                    user: { $nin: [req.user.id] },
                    Visibility: true,
                    status: true,
                    date: { $gt: new Date() }
                }
            }
            let coupon = await Coupon.find(cond).populate('category').populate('product_name');
            return response.ok(res, coupon);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getCouponById: async (req, res) => {
        try {
            let coupon = await Coupon.findById(req?.params?.id);
            return response.ok(res, coupon);
        } catch (error) {
            return response.error(res, error);
        }
    },

    couponByCouponCode: async (req, res) => {
        try {
            const cond = {
                coupon_code: req?.body?.coupon_code,
                Visibility: true,
                status: true,
                date: { $gt: new Date() }
            }
            let coupon = await Coupon.findOne(cond).populate('category').populate('product_name');
            if (coupon) {
                return response.ok(res, coupon);
            } else {
                return response.conflict(res, { message: 'Invalid coupon code.' });
            }

        } catch (error) {
            return response.error(res, error);
        }
    },
};