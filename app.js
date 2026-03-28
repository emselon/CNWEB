const express = require("express");
const cors = require("cors");
require("./common/db");

const app = express();

app.use(cors());
app.use(express.json());

// test server
app.get("/", (req, res) => {
  res.send("Backend GiaoHangNhanh chạy OK");
});

// ================= ROUTES =================

// Auth
const authRoute = require("./routes/auth.route");
app.use("/api/auth", authRoute);

// LoaiTaiKhoan
const loaitaikhoanRoute = require("./routes/loaitaikhoan.route");
app.use("/api/loaitaikhoan", loaitaikhoanRoute);

// UserInfo
const userRoutes = require("./routes/userinfo.route");
app.use("/api/userinfo", userRoutes);

// Shipper
const shipperRoutes = require("./routes/shipper.route");
app.use("/api/shipper", shipperRoutes);

// Restaurant
const restaurantRoute = require("./routes/restaurant.route");
app.use("/api/restaurant", restaurantRoute);

// Category
const categoryRoutes = require("./routes/category.route");
app.use("/api/category", categoryRoutes);

// TaiKhoan
const taikhoanRoute = require("./routes/taikhoan.route");
app.use("/api/taikhoan", taikhoanRoute);

// MenuItem
// MenuItem
const menuitemRoute = require("./routes/menuitem.route");
app.use("/api/menuitem", menuitemRoute);

// serve ảnh
app.use("/uploads", express.static("uploads"));
// Cart
const cartRoute = require("./routes/cart.route");
app.use("/api/cart", cartRoute);

// CartItems
const cartitemsRoute = require("./routes/cartitems.route");
app.use("/api/cartitems", cartitemsRoute);

// Orders
const ordersRoute = require("./routes/orders.route");
app.use("/api/orders", ordersRoute);

// OrderItems
const orderitemsRoute = require("./routes/orderitems.route");
app.use("/api/orderitems", orderitemsRoute);

// Deliveries
const deliveriesRoute = require("./routes/deliveries.route");
app.use("/api/deliveries", deliveriesRoute);

// Review
const reviewRoute = require("./routes/review.route");
app.use("/api/review", reviewRoute);

// Payment
const paymentRoute = require("./routes/payment.route");
app.use("/api/payment", paymentRoute);

module.exports = app;