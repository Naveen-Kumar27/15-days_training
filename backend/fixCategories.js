import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(() => mongoose.connection.db.collection('categories').find().toArray())
  .then(async (cats) => {
    for(let i=0; i<cats.length; i++) {
      await mongoose.connection.db.collection('categories').updateOne(
        { _id: cats[i]._id },
        { $set: { image: 'https://picsum.photos/seed/cat' + i + '/400/400' } }
      );
    }
    console.log('Category images fixed');
    process.exit(0);
  })
  .catch(console.error);
