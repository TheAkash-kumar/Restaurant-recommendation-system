import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  // 1. Data store karne ke liye simple State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // 2. Input box me type karte hi data save karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 3. Submit button dabane par backend me bhejane ka kaam
  const handleSubmit = async (e) => {
    e.preventDefault(); // Page ko automatic refresh hone se roke
    
    try {
      // Backend (Express) ke URL par data bhej rahe hain
      const response = await axios.post("http://localhost:5000/api/contact", formData);
      
      if (response.data.success) {
        alert("Message sent successfully!");
        // Form submit hone ke baad saare box ko wapas khali karna
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Error:", error);
      alert("please Login to send message.");
    }
  };

  return (
    <div className="w-full px-3 md:px-6 mt-4">

      {/* ================= HEADING ================= */}
      <p className="text-orange-500 text-sm font-semibold">GET IN TOUCH</p>
      <h1 className="text-white text-3xl md:text-5xl font-bold mt-2">Contact Us</h1>
      <p className="text-gray-400 mt-3 max-w-2xl">
        Have feedback, suggestions, or found incorrect restaurant information?
        We'd love to hear from you and improve your experience.
      </p>

      {/* ================= TOP SECTION ================= */}
      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {/* ================= CONTACT FORM ================= */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <h2 className="text-white text-xl font-semibold mb-5">Send Us a Message</h2>

          {/* Form me onSubmit lagaya hai */}
          <form className="space-y-4" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white outline-none"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white outline-none"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white outline-none"
            />

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white outline-none resize-none"
            />

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-all duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

        {/* ================= FEEDBACK SECTION ================= */}
        <div className="bg-[#111] border border-gray-800 rounded-2xl p-5">
          <h2 className="text-white text-xl font-semibold mb-5">How Can We Help?</h2>
          <div className="space-y-5">
            <div>
              <h3 className="text-orange-500 font-semibold">Suggest a Restaurant</h3>
              <p className="text-gray-400 text-sm mt-1">Recommend restaurants that should appear on our platform.</p>
            </div>
            <div>
              <h3 className="text-orange-500 font-semibold">Report Incorrect Information</h3>
              <p className="text-gray-400 text-sm mt-1">Help us keep restaurant details accurate and updated.</p>
            </div>
            <div>
              <h3 className="text-orange-500 font-semibold">Recommendation Feedback</h3>
              <p className="text-gray-400 text-sm mt-1">Tell us whether our recommendations were useful.</p>
            </div>
            <div>
              <h3 className="text-orange-500 font-semibold">General Inquiry</h3>
              <p className="text-gray-400 text-sm mt-1">Ask questions or share ideas to improve TasteFinder.</p>
            </div>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM CARD ================= */}
      <div className="mt-8 bg-[#111] border border-gray-800 rounded-2xl p-6">
        <h2 className="text-white text-xl font-semibold">Your Feedback Helps Us Improve</h2>
        <p className="text-gray-400 mt-2">
          TasteFinder is built to help users discover great restaurants.
          Every suggestion and feedback helps us improve recommendation quality.
        </p>
      </div>

    </div>
  );
};

export default Contact;