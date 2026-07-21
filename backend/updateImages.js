import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
import Product from './models/Product.js';

const verifiedImages = [
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1527799822367-a23354e09440?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1598440947619-225928d3bfef?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&h=600&q=80",
  "https://images.unsplash.com/photo-1571781256007-6c1d2271d374?auto=format&fit=crop&w=600&h=600&q=80"
];

mongoose.connect(process.env.MONGODB_URI)
  .then(() => Product.find())
  .then(async (products) => {
    for(let i=0; i<products.length; i++) {
      // Assign a verified beauty image based on index
      products[i].images = [verifiedImages[i % verifiedImages.length]];
      await products[i].save();
    }
    console.log('Product images updated to verified beauty products');
    process.exit(0);
  })
  .catch(console.error);
