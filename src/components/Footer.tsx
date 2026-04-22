"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { FaInstagram, FaLinkedinIn, FaFacebookF } from "react-icons/fa";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="38" height="38" viewBox="0 0 48 48" fill="none" className="flex-shrink-0">
                <path d="M24,2 C20,2 18,5 14,5 C8,5 3,12 4,22 C4.5,27 7,31 9,36 C10,39 11.5,42 13,44 C14.5,46 17,45 17,42 C17,38 18,35 21,33 C23,32 25,32 27,33 C30,35 31,38 31,42 C31,45 33.5,46 35,44 C36.5,42 38,39 39,36 C41,31 43.5,27 44,22 C45,12 40,5 34,5 C30,5 28,2 24,2Z" fill="#14B8A6"/>
                <path d="M29,5.5 C30.5,7.5 33,8 34,6.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.5"/>
                <ellipse cx="18" cy="18" rx="2.3" ry="3" fill="white"/>
                <ellipse cx="30" cy="18" rx="2.6" ry="3" fill="white"/>
                <path d="M18,25 C21,29 27,29 30,25" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none"/>
              </svg>
              <span className="text-[1.7rem] font-extrabold font-brand">
                Smiles <span className="text-teal-400">By Oshika</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t("footer_tagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-teal-400">{t("footer_quick_links")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">{t("footer_link_home")}</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">{t("footer_link_about")}</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">{t("footer_link_services")}</Link></li>
              <li><Link href="/gallery" className="hover:text-white transition-colors">{t("footer_link_gallery")}</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">{t("footer_link_contact")}</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-teal-400">{t("footer_services_title")}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{t("footer_svc_rct")}</li>
              <li>{t("footer_svc_cleaning")}</li>
              <li>{t("footer_svc_cosmetic")}</li>
              <li>{t("footer_svc_extraction")}</li>
              <li>{t("footer_svc_kids")}</li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4 text-teal-400">{t("footer_connect_title")}</h4>
            <p className="text-sm text-gray-400 mb-4">
              {t("footer_connect_desc")}
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-light border border-gray-600 flex items-center justify-center hover:bg-teal-600 hover:border-teal-600 transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-light border border-gray-600 flex items-center justify-center hover:bg-teal-600 hover:border-teal-600 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-lg" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-dark-light border border-gray-600 flex items-center justify-center hover:bg-teal-600 hover:border-teal-600 transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-lg" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          <p>{t("footer_copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
