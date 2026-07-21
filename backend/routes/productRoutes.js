import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
  createCategory,
  deleteCategory
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.route("/")
  .get(getProducts)
  .post(protect, admin, upload.array("images", 5), createProduct);

router.route("/categories")
  .get(getCategories)
  .post(protect, admin, upload.single("image"), createCategory);

router.route("/categories/:id")
  .delete(protect, admin, deleteCategory);

router.route("/:id")
  .get(getProductById)
  .put(protect, admin, upload.array("images", 5), updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
