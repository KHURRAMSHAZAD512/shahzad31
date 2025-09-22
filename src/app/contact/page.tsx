"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Message Sent!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="flex justify-center items-center">
      <div className="bg-gray-800 rounded-2xl shadow-lg p-10 w-full max-w-lg border border-cyan-500">
        <h1 className="text-3xl mb-6 text-cyan-400 font-bold text-center">Contact Me</h1>

        {/* Contact Info */}
        <div className="space-y-4 text-gray-300 mb-8">
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            📞 Phone: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            💬 WhatsApp: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900 p-3 rounded-lg shadow-md border border-gray-700">
            📧 Email: <span className="text-white">khurram0551512@gmail.com</span>
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-white focus:outline-none focus:border-cyan-400"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-green-500 text-white font-bold py-3 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
