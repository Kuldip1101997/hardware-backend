const mongoose = require("mongoose");
const Category = mongoose.model("Category");
const response = require("./../responses");
const mailNotification = require("../services/mailNotification");



module.exports = {

    createCategory: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.posted_by = req.user.id;
            let cat = new Category(payload);
            await cat.save();
            return response.ok(res, { message: 'Category added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getCategory: async (req, res) => {
        try {
            let category = await Category.find().sort({ rank: 1 });
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getCategoryBysuperCategoryId: async (req, res) => {
        try {
            let category = await Category.find({ super_categories: req.params.id });
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    // getCategory: async (req, res) => {
    //     try {
    //         let category = await Category.find();
    //         return response.ok(res, category);
    //     } catch (error) {
    //         return response.error(res, error);
    //     }
    // },
    // productSearch: async (req, res) => {
    //     try {
    //         let cond = {
    //             '$or': [
    //                 { name: { $regex: req.query.key, $options: "i" } },
    //                 // { categoryName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
    //                 // { themeName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
    //                 { categoryName: { $regex: req.query.key, $options: "i" } },
    //                 // { details: { $regex: q.location, $options: "i" } },
    //             ]
    //         };
    //         const product = await Product.find(cond).sort({ 'createdAt': -1 }).limit(4);
    //         return response.ok(res, product);
    //     } catch (error) {
    //         return response.error(res, error);
    //     }
    // },

    getCategoryBySearch: async (req, res) => {
        let cond = {
            '$or': [
                { name: { $regex: req.query.key, $options: "i" } },
                // { categoryName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                // { themeName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                // { categoryName: { $regex: req.query.key, $options: "i" } },
                // { details: { $regex: q.location, $options: "i" } },
            ]
        };
        try {
            let query = {}
            if (req.query.pincode) {
                query.price_slot = { $elemMatch: { pincode: { $in: [req.query.pincode.toString(), Number(req.query.pincode)] } } }
            }
            let category = await Category.aggregate([
                {
                    $match: cond
                },
                {
                    $lookup: {
                        from: 'products',
                        localField: '_id',
                        foreignField: 'category',
                        as: 'products',
                        pipeline: [
                            {
                                $match: query
                            },
                            {
                                $limit: 5
                            },
                        ]
                    }
                },
                {
                    $project: {
                        "name": 1,
                        "image": 1,
                        "products": 1
                    }
                },
            ]);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getPopularCategory: async (req, res) => {

        try {
            let query = {}
            if (req.query.pincode) {
                query.price_slot = { $elemMatch: { pincode: { $in: [req.query.pincode.toString(), Number(req.query.pincode)] } } }
            }
            let category = await Category.aggregate([
                // {
                //     $match: { popular: true }
                // },
                {
                    $lookup: {
                        from: 'products',
                        localField: '_id',
                        foreignField: 'category',
                        as: 'products',
                        pipeline: [
                            {
                                $match: query
                            },
                            {
                                $limit: 5
                            },
                            // {
                            //     $project: {
                            //         "varients": { $arrayElemAt: ["$varients.image", 0] },
                            //     }
                            // },
                            // {
                            //     $project: {
                            //         "image": { $arrayElemAt: ["$varients", 0] },
                            //     }
                            // }
                        ]
                    }
                },
                {
                    $project: {
                        "name": 1,
                        "image": 1,
                        "products": 1
                    }
                },
                // {
                //     $limit: 3
                // },
            ]);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getAllSuperCategoryWithCategory: async (req, res) => {

        try {
            let query = {}
            if (req.query.pincode) {
                query.price_slot = { $elemMatch: { pincode: { $in: [req.query.pincode.toString(), Number(req.query.pincode)] } } }
            }
            let category = await Category.aggregate([
                {
                    $lookup: {
                        from: 'supercategories',
                        localField: 'super_categories',
                        foreignField: '_id',
                        as: 'super_categories',
                        pipeline: [
                            {
                                $match: query
                            },
                        ]
                    }
                },
                {
                    $unwind: '$super_categories'
                },
                {
                    $sort: { rank: 1 }
                },
                {
                    $group: {
                        _id: "$super_categories._id",
                        name: { $first: "$super_categories.name" },
                        categories: { $push: "$$ROOT" },
                        rank:{$first:"$rank"}
                    }
                },
                 {
                    $sort: { rank: 1 }
                },

            ]);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },



    getCategoryById: async (req, res) => {
        try {
            let category = await Category.findById(req?.params?.id);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateCategory: async (req, res) => {
        try {
            const payload = req?.body || {};
            let category = await Category.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteCategory: async (req, res) => {
        try {
            await Category.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteAllCategory: async (req, res) => {
        try {
            const newid = req.body.category.map(f => new mongoose.Types.ObjectId(f))
            await Category.deleteMany({ _id: { $in: newid } });
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

};