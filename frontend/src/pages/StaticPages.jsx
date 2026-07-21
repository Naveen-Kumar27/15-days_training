import React from "react";
import { useForm } from "react-hook-form";
import { Button, Input } from "../components/UIComponents.jsx";
import axios from "axios";
import toast from "react-hot-toast";

// 1. ABOUT US PAGE
export const AboutUs = () => {
  return (
    <div className="space-y-12 pb-12">
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl font-extrabold uppercase bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent">Our Beauty Story</h1>
        <p className="text-xs text-neutral-500 leading-relaxed">
          Founded in 2026, Ziva Cosmetics is built on the philosophy of cruelty-free, luxury organic skincare. We aim to curate cosmetics that offer deep rejuvenation without compromising safety standards.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-6 bg-[#FFEBF0] border border-primary/10 rounded-2xl">
          <span className="text-3xl block mb-2">🌸</span>
          <h3 className="text-sm font-bold uppercase mb-1">Our Mission</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">To design luxury vegan beauty solutions powered by safe botanical active extracts.</p>
        </div>
        <div className="p-6 bg-[#FFEBF0] border border-primary/10 rounded-2xl">
          <span className="text-3xl block mb-2">✨</span>
          <h3 className="text-sm font-bold uppercase mb-1">Our Vision</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">Empowering globally radiant skincare rituals with premium standard cosmetics.</p>
        </div>
        <div className="p-6 bg-[#FFEBF0] border border-primary/10 rounded-2xl">
          <span className="text-3xl block mb-2">🌿</span>
          <h3 className="text-sm font-bold uppercase mb-1">Pure Ingredients</h3>
          <p className="text-xs text-neutral-600 leading-relaxed">Zero parabens, sulfates, or artificial elements. 100% dermatologically checked.</p>
        </div>
      </section>
    </div>
  );
};

// 2. CONTACT US PAGE
export const ContactUs = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/content/contact", data);
      toast.success("Message submitted successfully!");
      reset();
    } catch (error) {
      toast.error("Failed to submit contact details");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12">
      {/* Contact Info details */}
      <div className="space-y-6">
        <h1 className="text-3xl font-extrabold uppercase bg-gradient-to-r from-primary to-[#B28FCE] bg-clip-text text-transparent">Get In Touch</h1>
        <p className="text-xs text-neutral-500 leading-relaxed">
          Need help choosing a skin shade or tracking package deliveries? Contact our luxury Ziva concierge desk.
        </p>

        <div className="text-xs space-y-3 text-neutral-600 dark:text-neutral-300">
          <p>📍 <strong>Address:</strong> Ziva Luxury Tower, BKC, Mumbai, India</p>
          <p>📞 <strong>Phone:</strong> +91 800 ZIVA BEAUTY</p>
          <p>✉️ <strong>Email:</strong> support@zivacosmetics.com</p>
          <p>🕒 <strong>Hours:</strong> Mon - Sat: 9 AM - 6 PM</p>
        </div>
      </div>

      {/* Form Submission */}
      <div className="bg-white dark:bg-neutral-900 p-6 rounded-3xl border border-[#E91E63]/10 shadow-xl space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider">Send a Message</h3>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Name" placeholder="Your Name" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
          <Input label="Email" placeholder="yourname@domain.com" error={errors.email?.message} {...register("email", { required: "Email is required" })} />
          <Input label="Subject" placeholder="Skincare Inquiry" error={errors.subject?.message} {...register("subject", { required: "Subject is required" })} />
          
          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-500 block">Message</label>
            <textarea 
              rows="4" 
              placeholder="Write message details..." 
              className="w-full bg-white border border-neutral-200 text-xs px-3 py-2 rounded-xl outline-none placeholder:text-black placeholder:opacity-85" 
              {...register("message", { required: "Message is required" })}
            />
          </div>

          <Button type="submit" variant="primary" className="w-full">Submit Contact Message</Button>
        </form>
      </div>
    </div>
  );
};

// 3. FAQ PAGE
export const FAQ = () => {
  const faqs = [
    { q: "Are Ziva products suitable for sensitive skin?", a: "Yes. All our products are dermatologically formulated and checked for hyper-sensitive skin issues." },
    { q: "How can I track my package shipment?", a: "Navigate to your User profile -> My Orders -> and click Track Order to monitor active package routes." },
    { q: "Do you offer international shipping?", a: "Yes, standard shipping rates apply internationally. Delivery takes 7-10 days." },
    { q: "What is your refund policy?", a: "We offer complete 14-day hassle-free refunds on unopened premium packages." }
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      <h1 className="text-2xl font-black text-center dark:text-white uppercase tracking-wider">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 p-5 rounded-2xl space-y-2">
            <h4 className="text-xs font-extrabold text-[#E91E63]">{faq.q}</h4>
            <p className="text-xs text-neutral-500 leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. PRIVACY POLICY
export const PrivacyPolicy = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 border p-8 rounded-3xl space-y-6 text-xs text-neutral-500 leading-relaxed">
      <h1 className="text-xl font-bold dark:text-white uppercase">Privacy Policy</h1>
      <p>Your privacy is important to us. Ziva Cosmetics collects email identifiers and phone contacts to coordinate purchases, delivery schedules, and coupon code drop alerts.</p>
      <p>We do not sell user profiles. Cookie preferences are used to preserve local dark mode configurations and wishlist catalogs.</p>
    </div>
  );
};

// 5. TERMS & CONDITIONS
export const TermsAndConditions = () => {
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-neutral-900 border p-8 rounded-3xl space-y-6 text-xs text-neutral-500 leading-relaxed">
      <h1 className="text-xl font-bold dark:text-white uppercase">Terms and Conditions</h1>
      <p>By browsing Ziva Cosmetics, you agree to comply with Indian shipping directives. Any counterfeit formulation claims are subject to BKC Mumbai juridical review.</p>
    </div>
  );
};
