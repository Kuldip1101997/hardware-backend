const Razorpay = require("razorpay");
const response = require("../responses");


var instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY, key_secret: process.env.RAZORPAY_SECRET_KEY })



module.exports = {

    payment: async (req, res) => {
        console.log(req.body)
        try {
            const result = await instance.orders.create({
                "amount": req.body.amount,
                "currency": req.body.currency,
            })
            console.log(result)
            return response.ok(res, result);
        } catch (error) {
            console.log(error)
            return response.error(res, error);
        }
    },


};