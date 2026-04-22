"use client";

import { useState } from "react";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLanguage } from "@/i18n/LanguageContext";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaPaperPlane } from "react-icons/fa";

export default function ContactPage() {
  const { t } = useLanguage();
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
              {t("contact_badge")}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              {t("contact_title_1")} <span className="text-teal-600">{t("contact_title_2")}</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              {t("contact_subtitle")}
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
                  <h3 className="text-2xl font-bold text-dark">{t("form_thank_you_title")}</h3>
                  <p className="mt-4 text-gray-500 max-w-md mx-auto">
                    {t("form_thank_you_message")}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", phone: "", email: "", concern: "", message: "" });
                    }}
                    className="mt-6 text-teal-600 font-semibold hover:text-teal-500 transition-colors"
                  >
                    {t("form_submit_another")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-gray-100 rounded-3xl p-8 sm:p-10">
                  <h2 className="text-2xl font-bold text-dark mb-2">{t("form_title")}</h2>
                  <p className="text-gray-500 text-sm mb-8">
                    {t("form_subtitle")}
                  </p>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-dark mb-1.5">
                        {t("form_label_name")}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                        placeholder={t("form_placeholder_name")}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-dark mb-1.5">
                          {t("form_label_phone")}
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                          placeholder={t("form_placeholder_phone")}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-dark mb-1.5">
                          {t("form_label_email")}
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                          placeholder={t("form_placeholder_email")}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="concern" className="block text-sm font-medium text-dark mb-1.5">
                        {t("form_label_concern")}
                      </label>
                      <select
                        id="concern"
                        name="concern"
                        value={formData.concern}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-gray-600"
                      >
                        <option value="">{t("form_placeholder_concern")}</option>
                        <option value="toothache">{t("form_concern_toothache")}</option>
                        <option value="rct">{t("form_concern_rct")}</option>
                        <option value="cleaning">{t("form_concern_cleaning")}</option>
                        <option value="whitening">{t("form_concern_whitening")}</option>
                        <option value="extraction">{t("form_concern_extraction")}</option>
                        <option value="cosmetic">{t("form_concern_cosmetic")}</option>
                        <option value="restoration">{t("form_concern_restoration")}</option>
                        <option value="kids">{t("form_concern_kids")}</option>
                        <option value="consultation">{t("form_concern_consultation")}</option>
                        <option value="other">{t("form_concern_other")}</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-dark mb-1.5">
                        {t("form_label_details")}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all resize-none"
                        placeholder={t("form_placeholder_details")}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full bg-teal-600 text-white py-3.5 rounded-full font-semibold hover:bg-teal-500 transition-colors duration-200 shadow-lg shadow-teal-200 flex items-center justify-center gap-2"
                  >
                    <FaPaperPlane />
                    {t("form_submit_btn")}
                  </button>

                  <p className="mt-4 text-xs text-gray-400 text-center">
                    {t("form_privacy_note")}
                  </p>
                </form>
              )}
            </AnimateOnScroll>

            {/* Side Info */}
            <AnimateOnScroll className="lg:col-span-2" delay={0.2}>
              <div className="space-y-6">
                {/* How it works */}
                <div className="bg-teal-50 rounded-2xl p-6">
                  <h3 className="font-bold text-dark text-lg mb-4">{t("how_it_works_title")}</h3>
                  <div className="space-y-4">
                    {[
                      { step: "1", textKey: "how_step_1" },
                      { step: "2", textKey: "how_step_2" },
                      { step: "3", textKey: "how_step_3" },
                      { step: "4", textKey: "how_step_4" },
                    ].map((item) => (
                      <div key={item.step} className="flex gap-3">
                        <div className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold">
                          {item.step}
                        </div>
                        <p className="text-gray-600 text-sm pt-1">{t(item.textKey)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Why choose */}
                <div className="bg-white border border-gray-100 rounded-2xl p-6">
                  <h3 className="font-bold text-dark text-lg mb-4">{t("why_choose_title")}</h3>
                  <ul className="space-y-3">
                    {[
                      "why_choose_1",
                      "why_choose_2",
                      "why_choose_3",
                      "why_choose_4",
                      "why_choose_5",
                    ].map((key) => (
                      <li key={key} className="flex items-start gap-2">
                        <span className="text-teal-600 mt-0.5">✓</span>
                        <span className="text-gray-600 text-sm">{t(key)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Social links */}
                <div className="bg-dark rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">{t("follow_title")}</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {t("follow_subtitle")}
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
