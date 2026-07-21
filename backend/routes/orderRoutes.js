import express from "express";
import {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getOrders,
  createCoupon,
  getCoupons,
  deleteCoupon,
  validateCoupon,
  createReview,
  getReviewsByProduct,
  getReviews,
  deleteReview,
  getUsers,
  deleteUser,
  getAnalytics
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Order routes
router.route("/")
  .post(protect, placeOrder)
  .get(protect, admin, getOrders);

router.route("/my-orders")
  .get(protect, getMyOrders);

router.route("/analytics")
  .get(protect, admin, getAnalytics);

router.route("/users")
  .get(protect, admin, getUsers);

router.route("/users/:id")
  .delete(protect, admin, deleteUser);

router.route("/coupons")
  .post(protect, admin, createCoupon)
  .get(getCoupons);

router.route("/coupons/validate")
  .post(validateCoupon);

router.route("/coupons/:id")
  .delete(protect, admin, deleteCoupon);

router.route("/reviews")
  .get(protect, admin, getReviews);

router.route("/reviews/:id")
  .delete(protect, deleteReview);

router.route("/reviews/product/:productId")
  .get(getReviewsByProduct)
  .post(protect, createReview);

router.route("/:id")
  .get(protect, getOrderById)
  .put(protect, admin, updateOrderStatus);

export default router;
