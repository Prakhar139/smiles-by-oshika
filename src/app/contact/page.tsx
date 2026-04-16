"use client";

import { useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaPaperPlane } from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    concern: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API endpoint
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Contact
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              Book a <span className="text-teal-600">Consultation</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Fill in your details below and Dr. Oshika will personally reach out to you 
              to discuss your dental concerns.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <AnimateOnScroll className="lg:col-span-3">
              {submitted ? (
                <div className="bg-teal-50 rounded-3xl p-12 text-center">
                  <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaPaperPlane className="text-teal-600 text-3xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark">Thank You!</h3>
                  <p className="mt-4 text-gray-500 max-w-md mx-auto">
                    Your details have been received. Dr. Oshika will reach out to you shortly 
                    to discuss your dental concerns.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", phone: "", email: "", concern: "", message: "" });
                    }}
                    className="mt-6 text-teal-600 font-semibold hover:text-teal-500 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-gray-100 rounded-3xl p-8 sm:p-10">
                  <h2 className="text-2xl font-bold text-dark mb-2">Send Your Details</h2>
                  <p className="text-gray-500 text-sm mb-8">
                    Dr. Oshika will review your inquiry and get back to you within 24 hours.
                  </p>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1.5">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-dark mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="concern" className="block text-sm font-medium text-dark mb-1.5">
                        Dental Concern *
                      </label>
                      <select
                        id="concern"
                        name="concern"
                        value={formData.concern}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-gray-600"
                      >
                        <option value="">Select your concern</option>
                        <option value="toothache">Toothache / Pain</option>
                        <option value="rct">Root Canal Treatment</option>
                        <option value="cleaning">Teeth Cleaning</option>
                        <option value="whitening">Teeth Whitening / Bleaching</option>
                        <option value="extraction">Tooth Extraction</option>
                        <option value="cosmetic">Cosmetic / Esthetic Dentistry</option>
                        <option value="restoration">Fillings / Restoration</option>
                        <option value="kids">Kids Dental Care</option>
                        <option value="consultation">General Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-dark mb-1.5">
                        Additional Details
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all resize-none"
                        placeholder="Tell us more about your dental concern..."
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full bg-teal-600 text-white py-3.5 rounded-full font-semibold hover:bg-teal-500 transition-colors duration-200 shadow-lg shadow-teal-200 flex items-center justify-center gap-2"
                  >
                    <FaPaperPlane />
                    Send My Details
                  </button>

                  <p className="mt-4 text-xs text-gray-400 text-center">
                    Your information is safe with us. We never share your details with third parties.
                  </p>
                </form>
              )}
            </AnimateOnScroll>

            {/* Side Info */}
            <AnimateOnScroll className="lg:col-span-2" delay={0.2}>
              <div className="space-y-6">
                {/* How it works */}
                <div className="bg-teal-50 rounded-2xl p-6">
                  <h3 className="font-bold text-dark text-lg mb-4">How It Works</h3>
                  <div className="space-y-4">
                    {[
                      { step: "1", text: "Fill in the form with your details and dental concern" },
                      { step: "2", text: "Dr. Oshika reviews your inquiry within 24 hours" },
                      { step: "3", text: "She personally calls you to discuss your concern" },
                      { step: "4", text: "Get a personalized treatment plan and guidance" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-3">
                        <div className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                          {item.step}
                        </div>
                        <p className="text-gray-600 text-sm pt-1">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why choose */}
                <div className="bg-white border border-gray-100 rounded-2xl p-6">
                  <h3 className="font-bold text-dark text-lg mb-4">Why Choose Dr. Oshika?</h3>
                  <ul className="space-y-3">
                    {[
                      "3+ years of clinical experience",
                      "Gentle, patient-first approach",
                      "Expert in Root Canal & Cosmetic Dentistry",
                      "Great with anxious & pediatric patients",
                      "Personalized treatment plans",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-teal-600 mt-0.5">✓</span>
                        <span className="text-gray-600 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social links */}
                <div className="bg-dark rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Follow Dr. Oshika</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Stay updated with dental tips and updates.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                      aria-label="Instagram"
                    >
                      <FaInstagram className="text-lg" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <FaLinkedinIn className="text-lg" />
                    </a>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-600 transition-colors"
                      aria-label="Facebook"
                    >
                      <FaFacebookF className="text-lg" />
                    </a>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
