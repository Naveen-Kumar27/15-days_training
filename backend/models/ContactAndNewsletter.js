import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

const newsletterSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true }
  },
  { timestamps: true }
);

const Contact = mongoose.model("Contact", contactSchema);
const Newsletter = mongoose.model("Newsletter", newsletterSchema);

export { Contact, Newsletter };
