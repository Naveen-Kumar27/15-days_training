import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Coupon from "../models/Coupon.js";
import Review from "../models/Review.js";
import User from "../models/User.js";

// Place an order
export const placeOrder = async (req, res, next) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, itemsPrice, taxPrice, shippingPrice, discountPrice, totalPrice } = req.body;

    if (!orderItems || orderItems.length === 0) {
      res.status(400);
      throw new Error("No order items");
    }

    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      discountPrice,
      totalPrice
    });

    const createdOrder = await order.save();

    // Decrement product stock levels
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        product.stock = Math.max(0, product.stock - item.quantity);
        await product.save();
      }
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    next(error);
  }
};

// Fetch orders of logged in user
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// Fetch single order details
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email");
    if (order) {
      res.json(order);
    } else {
      res.status(404);
      throw new Error("Order not found");
    }
  } catch (error) {
    next(error);
  }
};

// Update order status (Admin)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (order) {
      order.status = req.body.status || order.status;
      if (req.body.status === "Delivered") {
        order.isDelivered = true;
        order.deliveredAt = Date.now();
        order.isPaid = true;
        order.paidAt = Date.now();
      }
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404);
      throw new Error("Order not found");
    }
  } catch (error) {
    next(error);
  }
};

// Fetch all orders (Admin)
export const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// Create a Coupon (Admin)
export const createCoupon = async (req, res, next) => {
  try {
    const { code, discountPercent, expiryDate } = req.body;
    const couponExists = await Coupon.findOne({ code: code.toUpperCase() });
    if (couponExists) {
      res.status(400);
      throw new Error("Coupon code already exists");
    }
    const coupon = await Coupon.create({ code, discountPercent, expiryDate });
    res.status(201).json(coupon);
  } catch (error) {
    next(error);
  }
};

// Get Coupons
export const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find({});
    res.json(coupons);
  } catch (error) {
    next(error);
  }
};

// Delete Coupon
export const deleteCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (coupon) {
      await coupon.deleteOne();
      res.json({ message: "Coupon removed" });
    } else {
      res.status(404);
      throw new Error("Coupon not found");
    }
  } catch (error) {
    next(error);
  }
};

// Validate Coupon
export const validateCoupon = async (req, res, next) => {
  try {
    const { code } = req.body;
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) {
      res.status(400);
      throw new Error("Invalid or inactive coupon code");
    }
    if (new Date(coupon.expiryDate) < new Date()) {
      res.status(400);
      throw new Error("Coupon has expired");
    }
    res.json(coupon);
  } catch (error) {
    next(error);
  }
};

// Create Product Review
export const createReview = async (req, res, next) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.productId);

    if (product) {
      const alreadyReviewed = await Review.findOne({
        product: req.params.productId,
        user: req.user._id
      });

      if (alreadyReviewed) {
        res.status(400);
        throw new Error("Product already reviewed by this user");
      }

      const review = await Review.create({
        product: req.params.productId,
        user: req.user._id,
        userName: req.user.name,
        rating: Number(rating),
        comment
      });

      const reviews = await Review.find({ product: req.params.productId });
      product.reviewsCount = reviews.length;
      product.rating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;
      await product.save();

      res.status(201).json(review);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    next(error);
  }
};

// Get reviews for a product
export const getReviewsByProduct = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

// Get all reviews (Admin)
export const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({}).populate("product", "name").sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

// Delete Review (Admin/Owner)
export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (review) {
      const productId = review.product;
      await review.deleteOne();

      const product = await Product.findById(productId);
      if (product) {
        const reviews = await Review.find({ product: productId });
        product.reviewsCount = reviews.length;
        product.rating = reviews.length > 0 ? reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length : 0;
        await product.save();
      }
      res.json({ message: "Review removed" });
    } else {
      res.status(404);
      throw new Error("Review not found");
    }
  } catch (error) {
    next(error);
  }
};

// Get all users list (Admin)
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select("-password");
    res.json(users);
  } catch (error) {
    next(error);
  }
};

// Delete user (Admin)
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (user) {
      await user.deleteOne();
      res.json({ message: "User removed" });
    } else {
      res.status(404);
      throw new Error("User not found");
    }
  } catch (error) {
    next(error);
  }
};

// Analytics Dashboard Data (Admin)
export const getAnalytics = async (req, res, next) => {
  try {
    const productsCount = await Product.countDocuments({});
    const ordersCount = await Order.countDocuments({});
    const usersCount = await User.countDocuments({});
    const orders = await Order.find({});
    const totalSales = orders.reduce((acc, order) => acc + (order.isPaid ? order.totalPrice : 0), 0);

    const pendingOrders = orders.filter(o => o.status === "Processing").length;
    const deliveredOrders = orders.filter(o => o.status === "Delivered").length;

    res.json({
      productsCount,
      ordersCount,
      usersCount,
      totalSales,
      pendingOrders,
      deliveredOrders
    });
  } catch (error) {
    next(error);
  }
};
