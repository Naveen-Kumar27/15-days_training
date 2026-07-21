import Blog from "../models/Blog.js";
import { Contact, Newsletter } from "../models/ContactAndNewsletter.js";

// Fetch blogs
export const getBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({}).sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    next(error);
  }
};

// Fetch single blog
export const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (blog) {
      res.json(blog);
    } else {
      res.status(404);
      throw new Error("Blog not found");
    }
  } catch (error) {
    next(error);
  }
};

// Create blog post (Admin)
export const createBlog = async (req, res, next) => {
  try {
    const { title, content, author, summary, tags } = req.body;
    let image = "";
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      image = req.body.image;
    }

    const blog = new Blog({
      title,
      content,
      author,
      summary,
      tags: tags ? (Array.isArray(tags) ? tags : tags.split(",")) : [],
      image
    });

    const created = await blog.save();
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
};

// Delete blog post (Admin)
export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (blog) {
      await blog.deleteOne();
      res.json({ message: "Blog removed" });
    } else {
      res.status(404);
      throw new Error("Blog not found");
    }
  } catch (error) {
    next(error);
  }
};

// Contact form submission
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;
    const contact = await Contact.create({ name, email, subject, message });
    res.status(201).json({ message: "Message submitted successfully", contact });
  } catch (error) {
    next(error);
  }
};

// Get contacts (Admin)
export const getContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find({}).sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    next(error);
  }
};

// Newsletter subscribe
export const subscribeNewsletter = async (req, res, next) => {
  try {
    const { email } = req.body;
    const exists = await Newsletter.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email is already subscribed" });
    }
    await Newsletter.create({ email });
    res.status(201).json({ message: "Subscribed to newsletter successfully" });
  } catch (error) {
    next(error);
  }
};

// Get subscribers list (Admin)
export const getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find({}).sort({ createdAt: -1 });
    res.json(subscribers);
  } catch (error) {
    next(error);
  }
};
