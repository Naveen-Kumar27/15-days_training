import Product from "../models/Product.js";
import Category from "../models/Category.js";

// Fetch all products with filter & sort options
export const getProducts = async (req, res, next) => {
  try {
    const { category, brand, rating, skinType, minPrice, maxPrice, sort, search, page = 1, limit = 12 } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (category) {
      query.category = category;
    }
    if (brand) {
      query.brand = brand;
    }
    if (skinType) {
      query.skinType = skinType;
    }
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = {};
    if (sort === "Newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "Price Low to High") {
      sortOption = { price: 1 };
    } else if (sort === "Price High to Low") {
      sortOption = { price: -1 };
    } else if (sort === "Popularity") {
      sortOption = { reviewsCount: -1 };
    } else {
      sortOption = { createdAt: -1 };
    }

    const count = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .limit(Number(limit))
      .skip(Number(limit) * (Number(page) - 1));

    res.json({
      products,
      page: Number(page),
      pages: Math.ceil(count / Number(limit)),
      total: count
    });
  } catch (error) {
    next(error);
  }
};

// Fetch single product details
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    next(error);
  }
};

// Add new product (Admin)
export const createProduct = async (req, res, next) => {
  try {
    const { name, brand, category, price, discount, stock, sku, description, ingredients, benefits, skinType, usageInstructions } = req.body;
    let images = [];

    if (req.files && req.files.length > 0) {
      images = req.files.map(file => `/uploads/${file.filename}`);
    } else if (req.body.images) {
      images = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
    } else {
      images = ["/uploads/placeholder.png"];
    }

    const product = new Product({
      name,
      brand,
      category,
      price,
      discount,
      stock,
      sku,
      description,
      images,
      ingredients,
      benefits,
      skinType,
      usageInstructions
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    next(error);
  }
};

// Edit product (Admin)
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      product.name = req.body.name || product.name;
      product.brand = req.body.brand || product.brand;
      product.category = req.body.category || product.category;
      product.price = req.body.price || product.price;
      product.discount = req.body.discount !== undefined ? req.body.discount : product.discount;
      product.stock = req.body.stock !== undefined ? req.body.stock : product.stock;
      product.sku = req.body.sku || product.sku;
      product.description = req.body.description || product.description;
      product.ingredients = req.body.ingredients || product.ingredients;
      product.benefits = req.body.benefits || product.benefits;
      product.skinType = req.body.skinType || product.skinType;
      product.usageInstructions = req.body.usageInstructions || product.usageInstructions;

      if (req.files && req.files.length > 0) {
        product.images = req.files.map(file => `/uploads/${file.filename}`);
      } else if (req.body.images) {
        product.images = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
      }

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    next(error);
  }
};

// Delete product (Admin)
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      await product.deleteOne();
      res.json({ message: "Product removed" });
    } else {
      res.status(404);
      throw new Error("Product not found");
    }
  } catch (error) {
    next(error);
  }
};

// GET Category controller
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

// CREATE Category (Admin)
export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    let image = "";
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    } else if (req.body.image) {
      image = req.body.image;
    }

    const category = new Category({ name, description, image });
    const created = await category.save();
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
};

// DELETE Category (Admin)
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (category) {
      await category.deleteOne();
      res.json({ message: "Category removed" });
    } else {
      res.status(404);
      throw new Error("Category not found");
    }
  } catch (error) {
    next(error);
  }
};
