"use strict";
const router = require("express").Router();
const user = require("../../app/controller/user");
const isAuthenticated = require("../../middlewares/isAuthenticated");
const blog = require("../../app/controller/blogs");
const category = require("../../app/controller/category");
const superCategory = require("../../app/controller/super-category");
const product = require("../../app/controller/product");
const { upload } = require("../../app/services/fileUpload");
const setting = require("../../app/controller/setting");
const theme = require("../../app/controller/theme");
const { getStoreById } = require("../../app/controller/store");
const store = require("../../app/controller/store");
const brand = require("../../app/controller/brand");
const notification = require("../../app/controller/notification");
const { payment } = require("../../app/controller/paymet");
const coupon = require("../../app/controller/coupon");
const dashboard = require("../../app/controller/dashboard");

router.post("/login", user.login);
router.post("/signUp", user.signUp);
router.post("/sendOTP", user.sendOTP);
router.post("/sendOTPForSignUp", user.sendotpforsignup);
router.post("/verifyOTP", user.verifyOTP);
router.post("/changePassword", user.changePassword);
router.post(
    "/user/fileupload",
    upload.single("file"),
    user.fileUpload
);
router.get("/getuserlist/:type", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getUserList);
router.get("/getSellerList", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getSellerList);
router.post("/getInTouch", user.createGetInTouch);
router.get("/getInTouch/:id", user.updateGetInTouch);
router.post("/get-getInTouch", user.getGetInTouch);
router.delete("/user/delgetintouch/:id", user.deleteGetInTouch);

router.post("/add-subscriber", user.addNewsLetter);
router.get("/get-subscriber", user.getNewsLetter);
router.post("/del-subscriber", user.DeleteNewsLetter);
router.delete("/deleteCustomer/:id", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.deleteCustomer);

// router.post(
//   "/profile/changePassword",
//   isAuthenticated(["USER", "ADMIN","SELLER"]),
//   user.changePasswordProfile
// );

router.get("/getProfile", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getProfile);
router.post("/updateProfile", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.updateProfile);


//blogs
router.get("/getblogcategory", blog.getBloggCategory);
router.post(
    "/create-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.createBlog
);
router.get("/get-blog", blog.getBlog);
router.post(
    "/update-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.updateBlog
);
router.post("/getBlogById", blog.getBlogById);
router.post("/getBlogByCategory", blog.getBlogByCategory);
router.delete(
    "/delete-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.deleteBlog
);

//Category
router.get("/getCategoryById/:id", category.getCategoryById);
router.get("/getCategoryBysuperCategoryId/:id", category.getCategoryBysuperCategoryId);
router.post(
    "/createCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.createCategory
);
router.get("/getCategory", category.getCategory);
router.get("/getPopularCategory", category.getPopularCategory);
router.get("/getCategoryBySearch", category.getCategoryBySearch);
router.post(
    "/updateCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.updateCategory
);
router.delete(
    "/deleteCategory/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.deleteCategory
);
router.post(
    "/deleteAllCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.deleteAllCategory
);

router.get("/getAllSuperCategoryWithCategory", category.getAllSuperCategoryWithCategory);
// super category//

router.post("/createSuperCategory", isAuthenticated(["USER", "ADMIN", "SELLER"]), superCategory.createSuperCategory);
router.post("/updateSuperCategory", isAuthenticated(["USER", "ADMIN", "SELLER"]), superCategory.updateSuperCategory);
router.get("/getSuperCategory", superCategory.getSuperCategory);
router.delete("/deleteSuperCategory/:id", isAuthenticated(["USER", "ADMIN", "SELLER"]), superCategory.deleteSuperCategory);
// router.get("/getSuperCategoryById/:id", superCategory.getSuperCategoryById);

//Theme
router.get("/getThemeById/:id", theme.getThemeById);
router.post(
    "/createTheme",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.createTheme
);
router.get("/getTheme", theme.getTheme);
router.post(
    "/updateTheme",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.updateTheme
);
router.delete(
    "/deleteTheme/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.deleteTheme
);
router.post(
    "/deleteAllCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.deleteAllTheme
);

// dashboard

router.get("/getDashboardStats", isAuthenticated(["ADMIN", "SELLER"]), dashboard.getDashboardData);
router.get("/getSalesStats", isAuthenticated(["ADMIN", "SELLER"]), dashboard.getMonthlyProductSales);
// router.get("/getTopProductSales", isAuthenticated(["ADMIN", "SELLER"]), dashboard.getTopProductSales);
// router.get("/getDailyTopSellingProduct", isAuthenticated(["ADMIN", "SELLER"]), dashboard.getDailyTopSellingProduct);

//Product
router.get("/getProductById/:id", product.getProductById);
router.get("/getProductBycategoryId", product.getProductBycategoryId);
router.get("/getProductBythemeId/:id", product.getProductBythemeId);
router.post(
    "/createProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.createProduct
);
router.get("/getProduct", product.getProduct);
router.get("/getSponseredProduct", product.getSponseredProduct);

router.post(
    "/updateProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.updateProduct
);

router.get(
    "/topselling",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.topselling
);

router.get(
    "/getnewitem",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.getnewitem
);

router.get(
    "/getcolors",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.getColors
);

router.delete(
    "/deleteProduct/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.deleteProduct
);
router.post(
    "/deleteAllProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.deleteAllProduct
);
router.get("/getProductByBrandId/:id", product.getProductByBrandId);
router.get("/getAllProductWithBrand", product.getAllProductWithBrand);
router.get("/getOrdersById/:id", product.getOrdersById);

//Brand
router.get("/getBrandById/:id", brand.getBrandById);
router.post(
    "/createBrand",
    isAuthenticated(["USER", "ADMIN"]),
    brand.createBrand
);
router.get("/getBrand", brand.getBrand);
router.post(
    "/updateBrand",
    isAuthenticated(["USER", "ADMIN"]),
    brand.updateBrand
);
router.delete(
    "/deleteBrand/:id",
    isAuthenticated(["USER", "ADMIN"]),
    brand.deleteBrand
);
router.post(
    "/deleteAllBrand",
    isAuthenticated(["USER", "ADMIN"]),
    brand.deleteAllBrand
);


//Store
router.get("/getStoreById/:id", store.getStoreById);
router.post(
    "/createStore",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.createStore
);
router.get("/getStore", isAuthenticated(["USER", "ADMIN", "SELLER"]), store.getStore);
router.post(
    "/updateStore",
    isAuthenticated(["ADMIN", "SELLER"]),
    store.updateStore
);

router.delete(
    "/deleteStore/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.deleteStore
);
router.post(
    "/deleteAllStore",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.deleteAllStore
);

/// setting
router.post("/createsetting", setting.createSetting);
router.get("/getsetting", setting.getSetting);
router.post(
    "/updatesetting",
    setting.updateSetting)


// product request
router.post(
    "/createProductRquest",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.requestProduct
);

router.post(
    "/checkqty",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.CheckQty
);

router.get(
    "/getProductRquest",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProduct
);

router.post(
    "/getOrderBySeller",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getOrderBySeller
);

router.delete("/deleteOrders/:id", isAuthenticated(["USER", "ADMIN", "SELLER"]), product.deleteOrders);

router.get(
    "/productsearch",
    product.productSearch
);

router.post(
    "/updateProductRequest/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.updaterequestProduct
);

router.get(
    "/getProductRequest/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProductbyid
);

router.get(
    "/getProductRequestbyUser",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProductbyuser
);


// Notification
router.post(
    "/createBulkNotification",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    notification.createBulkNotification
);

// coupon //
router.post("/createCoupon", isAuthenticated(["USER", "ADMIN", "SELLER"]), coupon.createCoupon);
router.post("/updateCoupon", isAuthenticated(["USER", "ADMIN", "SELLER"]), coupon.updateCoupon);
router.delete("/deleteCoupon/:id", isAuthenticated(["USER", "ADMIN", "SELLER"]), coupon.deleteCoupon);
router.get("/getCoupon", isAuthenticated(["USER", "ADMIN", "SELLER"]), coupon.getCoupon);
router.get("/getCouponById/:id", coupon.getCouponById);
router.post("/couponByCouponCode", isAuthenticated(["USER", "ADMIN", "SELLER"]), coupon.couponByCouponCode);

router.post('/payment', payment)
module.exports = router;
