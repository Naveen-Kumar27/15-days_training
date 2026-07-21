import express from "express";
import {
  getBlogs,
  getBlogById,
  createBlog,
  deleteBlog,
  submitContact,
  getContacts,
  subscribeNewsletter,
  getSubscribers
} from "../controllers/blogController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.route("/blogs")
  .get(getBlogs)
  .post(protect, admin, upload.single("image"), createBlog);

router.route("/blogs/:id")
  .get(getBlogById)
  .delete(protect, admin, deleteBlog);

router.route("/contact")
  .post(submitContact)
  .get(protect, admin, getContacts);

router.route("/newsletter")
  .post(subscribeNewsletter)
  .get(protect, admin, getSubscribers);

export default router;
