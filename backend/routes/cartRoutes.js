import express from "express";
import {
  getCart,
  updateCartItem,
  removeCartItem,
  getWishlist,
  toggleWishlist
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/cart")
  .get(protect, getCart)
  .post(protect, updateCartItem);

router.route("/cart/:productId")
  .delete(protect, removeCartItem);

router.route("/wishlist")
  .get(protect, getWishlist)
  .post(protect, toggleWishlist);

export default router;
