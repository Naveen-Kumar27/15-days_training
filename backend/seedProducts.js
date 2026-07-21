import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const mockProducts = [
  {
    name: "Hydrating Rose Serum",
    brand: "Ziva Beauty",
    category: "Skincare",
    price: 1499,
    discount: 10,
    stock: 50,
    sku: "ZIV-SKN-001",
    description: "Deeply hydrating serum infused with organic rose extracts.",
    images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Rose water, Hyaluronic Acid, Vitamin E",
    benefits: "Hydration, Glowing skin",
    skinType: "All Skin Types",
    usageInstructions: "Apply 2-3 drops twice daily.",
    rating: 4.8,
    reviewsCount: 120
  },
  {
    name: "Matte Velvet Lipstick",
    brand: "Luxe Color",
    category: "Makeup",
    price: 899,
    discount: 0,
    stock: 200,
    sku: "LUX-MKP-042",
    description: "Long-lasting matte lipstick in striking ruby red.",
    images: ["https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Beeswax, Castor Oil, Pigments",
    benefits: "Long-lasting color, non-drying",
    skinType: "All Skin Types",
    usageInstructions: "Apply directly to lips.",
    rating: 4.5,
    reviewsCount: 85
  },
  {
    name: "Vitamin C Brightening Cream",
    brand: "Glow Essentials",
    category: "Skincare",
    price: 1250,
    discount: 15,
    stock: 75,
    sku: "GLO-SKN-010",
    description: "Daily brightening cream powered by Vitamin C and antioxidants.",
    images: ["https://images.unsplash.com/photo-1611077543881-8935cbb53123?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Vitamin C, Aloe Vera, Shea Butter",
    benefits: "Brightens complexion, reduces dark spots",
    skinType: "Combination",
    usageInstructions: "Massage onto face and neck every morning.",
    rating: 4.7,
    reviewsCount: 204
  },
  {
    name: "Luminous Foundation",
    brand: "Flawless",
    category: "Makeup",
    price: 1800,
    discount: 5,
    stock: 120,
    sku: "FLW-MKP-100",
    description: "Lightweight, buildable foundation with a radiant finish.",
    images: ["https://images.unsplash.com/photo-1599305090598-fe179d501227?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Water, Glycerin, Titanium Dioxide",
    benefits: "Even skin tone, glowing finish",
    skinType: "All Skin Types",
    usageInstructions: "Apply with sponge or brush and blend.",
    rating: 4.6,
    reviewsCount: 315
  },
  {
    name: "Soothing Lavender Toner",
    brand: "Herbals",
    category: "Skincare",
    price: 650,
    discount: 0,
    stock: 90,
    sku: "HRB-SKN-005",
    description: "Gentle alcohol-free toner that calms and balances skin.",
    images: ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Lavender Water, Witch Hazel",
    benefits: "Balances pH, soothes irritation",
    skinType: "Sensitive",
    usageInstructions: "Apply with cotton pad after cleansing.",
    rating: 4.4,
    reviewsCount: 65
  },
  {
    name: "Volumizing Mascara",
    brand: "EyeEnvy",
    category: "Makeup",
    price: 750,
    discount: 20,
    stock: 300,
    sku: "EYE-MKP-022",
    description: "Intense black mascara for bold, dramatic lashes.",
    images: ["https://images.unsplash.com/photo-1512496015851-a1c868ac1b31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Water, Beeswax, Carbon Black",
    benefits: "Thickens lashes, waterproof",
    skinType: "All Skin Types",
    usageInstructions: "Wiggle brush from root to tip.",
    rating: 4.9,
    reviewsCount: 521
  },
  {
    name: "Nourishing Hair Oil",
    brand: "Botanics",
    category: "Haircare",
    price: 1100,
    discount: 0,
    stock: 60,
    sku: "BOT-HAR-015",
    description: "A rich blend of argan and jojoba oils for shiny hair.",
    images: ["https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Argan Oil, Jojoba Oil, Almond Oil",
    benefits: "Reduces frizz, adds shine",
    skinType: "All",
    usageInstructions: "Apply to damp hair ends.",
    rating: 4.8,
    reviewsCount: 198
  },
  {
    name: "Floral Eau de Parfum",
    brand: "Aura",
    category: "Fragrance",
    price: 3500,
    discount: 10,
    stock: 40,
    sku: "AUR-FRG-001",
    description: "A captivating fragrance with notes of jasmine and sandalwood.",
    images: ["https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Alcohol, Fragrance Oils, Water",
    benefits: "Long-lasting scent",
    skinType: "All",
    usageInstructions: "Spray on pulse points.",
    rating: 4.9,
    reviewsCount: 112
  },
  {
    name: "Revitalizing Night Cream",
    brand: "Ziva Beauty",
    category: "Skincare",
    price: 1850,
    discount: 25,
    stock: 80,
    sku: "ZIV-SKN-099",
    description: "Intense overnight repair cream for youthful skin.",
    images: ["https://images.unsplash.com/photo-1556228720-195a672e8a03?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600&q=80"],
    ingredients: "Retinol, Peptides, Ceramide",
    benefits: "Anti-aging, deep moisturization",
    skinType: "Dry",
    usageInstructions: "Apply every night before bed.",
    rating: 4.7,
    reviewsCount: 267
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB.");
    
    await Product.deleteMany();
    console.log("Cleared existing products.");
    
    await Product.insertMany(mockProducts);
    console.log("Successfully seeded 9 mock products!");
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
