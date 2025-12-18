"use client";

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="bg-white rounded-3xl p-10 shadow-lg border-2 border-gray-100">
      <h3 className="text-[38px] leading-[1.1] font-bold text-gray-900 mb-8">We'd love to hear from you</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-name" className="block text-[15px] font-medium text-gray-900 mb-2">Name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-5 h-12 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-[15px] bg-white"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[15px] font-medium text-gray-900 mb-2">Email</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-5 h-12 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-[15px] bg-white"
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-[15px] font-medium text-gray-900 mb-2">Message</label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            placeholder="Enter your message"
            className="w-full px-5 py-4 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none resize-none text-[15px] bg-white"
            required
          ></textarea>
        </div>
        <p className="text-[13px] text-gray-500 leading-[1.6]">
          All the fields are required. By sending the form you agree to the <a href="/terms" className="text-emerald-600 hover:underline">Terms & Conditions</a> and <a href="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</a>.
        </p>
        <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-14 text-[15px] font-medium rounded-lg transition-colors">
          Send Message
        </button>
      </form>
    </div>
  );
}