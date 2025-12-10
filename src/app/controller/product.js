const mongoose = require("mongoose");
const Product = mongoose.model("Product");
const ProductRequest = mongoose.model("ProductRequest")
const User = mongoose.model("User");
const response = require("./../responses");
const mailNotification = require("../services/mailNotification");
const coupon = require("../model/coupon");
// const { User } = require("@onesignal/node-onesignal");
const Category = mongoose.model("Category");
const Coupon = mongoose.model("Coupon");
const moment = require("moment");

module.exports = {

    createProduct: async (req, res) => {
        try {
            const payload = req?.body || {};
            let cat = new Product(payload);
            await cat.save();
            return response.ok(res, { message: 'Product added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getProduct: async (req, res) => {
        try {
            let data = {};

            if (req.query.seller_id) {
                data.userid = req.query.seller_id;
            }

            if (req.query.pincode) {
                data.price_slot = {
                    $elemMatch: {
                        pincode: {
                            $in: [req.query.pincode.toString(), Number(req.query.pincode)]
                        }
                    }
                };
            }

            const limit = parseInt(req.query.limit);
            const page = parseInt(req.query.page);
            const usePagination = !isNaN(limit) && !isNaN(page);

            let query = Product.find(data).populate('category').sort({ createdAt: -1 });

            if (usePagination) {
                const skip = (page - 1) * limit;
                query = query.skip(skip).limit(limit);
            }

            const product = await query.exec();

            if (usePagination) {
                const totalProducts = await Product.countDocuments(data);
                const totalPages = Math.ceil(totalProducts / limit);

                return res.status(200).json({
                    status: true,
                    data: product,
                    pagination: {
                        totalItems: totalProducts,
                        totalPages: totalPages,
                        currentPage: page,
                        itemsPerPage: limit,
                    },
                });
            } else {
                return res.status(200).json({
                    status: true,
                    data: product,
                });
            }
        } catch (error) {
            return response.error(res, error);
        }
    },


    getSponseredProduct: async (req, res) => {
        try {
            let data = { sponsered: true }
            if (req.query.seller_id) {
                data.userid = req.query.seller_id
            }
            let product = await Product.find(data).populate('category').sort({ 'createdAt': -1 });
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getProductById: async (req, res) => {
        try {
            let product = await Product.findById(req?.params?.id).populate('category').populate('recommended');
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getProductBycategoryId: async (req, res) => {
        console.log(req.query)
        try {
            let cond = {}
            if (req.query.key) {
                cond['$or'] = [
                    { name: { $regex: req.query.key, $options: "i" } },
                    // { categoryName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                    // { themeName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                    { categoryName: { $regex: req.query.key, $options: "i" } },
                    // { details: { $regex: q.location, $options: "i" } },
                ]
            }
            if (req.query.pincode) {
                cond.price_slot = { $elemMatch: { pincode: { $in: [req.query.pincode.toString(), Number(req.query.pincode)] } } }
            }
            if (req?.query?.category) {
                cond.categoryName = req?.query?.category
            }
            if (req?.query?.product_id) {
                cond._id = { $ne: req?.query?.product_id }
            }
            let sort_by = {}
            if (req.query.is_top) {
                cond.is_top = true
            }
            if (req.query.is_new) {
                cond.is_new = true
            }

            if (req.query.colors && req.query.colors.length > 0) {
                cond.varients = { $ne: [], $elemMatch: { color: { $in: req.query.colors } } }
            }

            if (req.query.sort_by) {
                if (req.query.sort_by === 'featured' || req.query.sort_by === 'new') {
                    sort_by.createdAt = -1
                }

                if (req.query.sort_by === 'old') {
                    sort_by.createdAt = 1
                }

                if (req.query.sort_by === 'a_z') {
                    sort_by.name = 1
                }

                if (req.query.sort_by === 'z_a') {
                    sort_by.name = -1
                }

                if (req.query.sort_by === 'low') {
                    sort_by.price = 1
                }

                if (req.query.sort_by === 'high') {
                    sort_by.price = -1
                }
            } else {
                sort_by.createdAt = -1
            }

            console.log('mycond========>', cond)
            console.log('query========>', req.query)
            const cat = await Category.findOne({ name: req?.query?.category });
            const product = await Product.find(cond).populate('category').sort(sort_by);

            return response.ok(res, { product, category: cat });
        } catch (error) {
            return response.error(res, error);
        }
    },

    getProductBythemeId: async (req, res) => {
        console.log(req.query)
        try {
            let cond = {
                theme: { $in: [req?.params?.id] }
            }
            let sort_by = {}
            if (req.query.is_top) {
                cond.is_top = true
            }
            if (req.query.is_new) {
                cond.is_new = true
            }

            if (req.query.colors && req.query.colors.length > 0) {
                cond.varients = { $ne: [], $elemMatch: { color: { $in: req.query.colors } } }
            }

            if (req.query.sort_by) {
                if (req.query.sort_by === 'featured' || req.query.sort_by === 'new') {
                    sort_by.createdAt = -1
                }

                if (req.query.sort_by === 'old') {
                    sort_by.createdAt = 1
                }

                if (req.query.sort_by === 'a_z') {
                    sort_by.name = 1
                }

                if (req.query.sort_by === 'z_a') {
                    sort_by.name = -1
                }

                if (req.query.sort_by === 'low') {
                    sort_by.price = 1
                }

                if (req.query.sort_by === 'high') {
                    sort_by.price = -1
                }
            } else {
                sort_by.createdAt = -1
            }
            const product = await Product.find(cond).populate('theme').sort(sort_by);
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },
    getColors: async (req, res) => {
        try {
            let product = await Product.aggregate([

                { $unwind: "$varients" },
                {
                    $group: {
                        _id: null, // We don't need to group by a specific field, so use null
                        uniqueColors: { $addToSet: "$varients.color" } // $addToSet ensures uniqueness
                    }
                },
                {
                    $project: {
                        _id: 0, // Exclude _id from the output
                        uniqueColors: 1
                    }
                }
            ])

            return response.ok(res, product[0]);
        } catch (error) {
            return response.error(res, error);
        }
    },

    updateProduct: async (req, res) => {
        try {
            const payload = req?.body || {};
            let product = await Product.findByIdAndUpdate(payload?.id, payload, {
                new: true,
                upsert: true,
            });
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },


    topselling: async (req, res) => {
        try {
            let product = await Product.find({ is_top: true });
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getnewitem: async (req, res) => {
        try {
            let product = await Product.find({ is_new: true });
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteProduct: async (req, res) => {
        try {
            await Product.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteAllProduct: async (req, res) => {
        try {
            const newid = req.body.products.map(f => new mongoose.Types.ObjectId(f))
            await Product.deleteMany({ _id: { $in: newid } });
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    CheckQty: async (req, res) => {
        try {
            let messagelist = ''
            let err = []
            await Promise.all(
                req.body.map(async f => {
                    const product = await Product.findById(f.product);
                    if (product.stock <= 0) {
                        messagelist = `${messagelist ? messagelist + ', ' : ''}The ${product.name} is out of stock`
                        err.push(f)
                    } else if (product.stock < Number(f.qty)) {
                        messagelist = `${messagelist ? messagelist + ', ' : ''}There are only ${product.stock} units of ${product.name} available`
                        err.push(f)
                    }
                }))
            return response.ok(res, { message: messagelist + '. Please modify your cart items according to our item availability and proceed', err: err.length > 0 });
        } catch (error) {
            return response.error(res, error);
        }
    },



    requestProduct: async (req, res) => {
        try {
            const payload = req?.body || {};
            payload.user = req.user.id

            const orderId = `ORD-${moment().format('DDMMYY-HHmmss')}`;
            payload.orderId = orderId;

            let cat = new ProductRequest(payload);
            if (payload.coupon && payload.coupon_type === 'Single Use Coupon') {
                await Coupon.findByIdAndUpdate(payload.coupon, { $push: { user: req?.user?.id } })
            }
            await cat.save();
            if (payload.shiping_address) {
                await User.findByIdAndUpdate(req.user.id, { shiping_address: payload.shiping_address })
            }
            await Promise.all(
                req.body.productDetail.map(async f => {
                    console.log(f)
                    const product = await Product.findByIdAndUpdate(f.product, { $inc: { stock: -f.qty } });
                    console.log(product)
                }))
            // await Product.findByIdAndUpdate(payload?.productDetail._id, payload.productDetail);
            return response.ok(res, { message: 'Product request added successfully' });
        } catch (error) {
            return response.error(res, error);
        }
    },
    getrequestProduct: async (req, res) => {
        try {
            const product = await ProductRequest.find().populate('user category', '-password -varients').sort({ createdAt: -1 })
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getOrderBySeller: async (req, res) => {
        try {
            let cond = {}
            if (req.body.curDate) {
                const startDate = new Date(req.body.curDate);
                const endDate = new Date(new Date(req.body.curDate).setDate(startDate.getDate() + 1));
                cond.createdAt = { $gte: startDate, $lte: endDate };
            }
            if (req.user.type === "SELLER") {
                cond = {
                    productDetail: { $elemMatch: { seller_id: req.user.id } },
                }
            }
            if (req.query.type === 'SELLER') {

                req.user.type === "SELLER"
            }

            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const skip = (page - 1) * limit;

            const product = await ProductRequest.find(cond)
                .populate('user', '-password -varients')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate('productDetail.product')

            const totalItems = await ProductRequest.countDocuments(cond);
            const totalPages = Math.ceil(totalItems / limit);

            return res.status(200).json({
                status: true,
                data: product,
                pagination: {
                    totalItems,
                    totalPages,
                    currentPage: page,
                    itemsPerPage: limit,
                },
            });
        } catch (error) {
            return response.error(res, error);
        }
    },

    deleteOrders: async (req, res) => {
        try {
            await ProductRequest.findByIdAndDelete(req?.params?.id);
            return response.ok(res, { meaasge: "Deleted successfully" });
        } catch (error) {
            return response.error(res, error);
        }
    },

    productSearch: async (req, res) => {
        try {
            let cond = {
                '$or': [
                    { name: { $regex: req.query.key, $options: "i" } },
                    // { categoryName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                    // { themeName: { $in: [{ $regex: req.query.key, $options: "i" }] } },
                    { categoryName: { $regex: req.query.key, $options: "i" } },
                    // { details: { $regex: q.location, $options: "i" } },
                ]
            };
            const product = await Product.find(cond).sort({ 'createdAt': -1 }).limit(4);
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    updaterequestProduct: async (req, res) => {
        try {
            const product = await ProductRequest.findByIdAndUpdate(req.params.id, req.body, { upsert: true, new: true })
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getrequestProductbyid: async (req, res) => {
        try {
            const product = await ProductRequest.findById(req.params.id).populate('user', '-password').populate('productDetail.product')
            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getrequestProductbyuser: async (req, res) => {
        try {
            // const product = await ProductRequest.find({ user: req.user.id }).populate('productDetail.product', '-varients')
            const product = await ProductRequest.aggregate([
                {
                    $match: { user: new mongoose.Types.ObjectId(req.user.id) }
                },
                {
                    $sort: { 'createdAt': -1 }
                },
                {
                    $unwind: {
                        path: '$productDetail',
                        preserveNullAndEmptyArrays: true
                    }
                },
                {
                    $lookup: {
                        from: 'products',
                        localField: 'productDetail.product',
                        foreignField: '_id',
                        as: 'productDetail.product',
                        pipeline: [

                            {
                                $project: {
                                    name: 1
                                }
                            },

                        ]
                    }
                },
                {
                    $unwind: {
                        path: '$productDetail.product',
                        preserveNullAndEmptyArrays: true
                    }
                },

            ])

            return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getProductByBrandId: async (req, res) => {
        // try {
        //     let product = await Product.find({ brand: req.params.id });
        //     return response.ok(res, product);
        // } catch (error) {
        //     return response.error(res, error);
        // }

        try {
            let data = {};

            const limit = parseInt(req.query.limit);
            const page = parseInt(req.query.page);
            const usePagination = !isNaN(limit) && !isNaN(page);

            let query = Product.find({ brand: req.params.id });

            if (usePagination) {
                const skip = (page - 1) * limit;
                query = query.skip(skip).limit(limit);
            }

            const product = await query.exec();
            if (usePagination) {
                const totalProducts = await Product.countDocuments(data);
                const totalPages = Math.ceil(totalProducts / limit);

                return res.status(200).json({
                    status: true,
                    data: product,
                    pagination: {
                        totalItems: totalProducts,
                        totalPages: totalPages,
                        currentPage: page,
                        itemsPerPage: limit,
                    },
                });
            } else {
                return res.status(200).json({
                    status: true,
                    data: product,
                });
            }

            // let product = await Product.find({ brand: req.params.id });
            // return response.ok(res, product);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getAllProductWithBrand: async (req, res) => {
        try {
            let query = {}
            if (req.query.pincode) {
                query.price_slot = { $elemMatch: { pincode: { $in: [req.query.pincode.toString(), Number(req.query.pincode)] } } }
            }
            let category = await Product.aggregate([
                {
                    $lookup: {
                        from: 'brands',
                        localField: 'brand',
                        foreignField: '_id',
                        as: 'brand',
                        pipeline: [
                            {
                                $match: query
                            },
                        ]
                    }
                },
                {
                    $unwind: '$brand'
                },
                {
                    $group: {
                        _id: "$brand._id",
                        name: { $first: "$brand.name" },
                        product: { $push: "$$ROOT" },
                    }
                },
            ]);
            return response.ok(res, category);
        } catch (error) {
            return response.error(res, error);
        }
    },

    getOrdersById: async (req, res) => {
        try {
            //let cond = { type: 'PROVIDER'};
            let guards = await ProductRequest.find({ user: req?.user?.id });
            console.log('AAAAA', guards)
            let orders = await ProductRequest.aggregate([
                {
                    $match: { user: new mongoose.Types.ObjectId(req?.params?.id) }
                },
                {
                    $group: {
                        _id: null,
                        productCount: {
                            $sum: { $size: "$productDetail" }
                        },
                        totalMainTotal: {
                            $sum: "$main_total"
                        }
                    }
                }
            ])
            return response.ok(res, { orders });
        } catch (error) {
            return response.error(res, error);
        }
    },
};