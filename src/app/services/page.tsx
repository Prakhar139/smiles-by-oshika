"use client";

import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  FaTooth,
  FaTeethOpen,
  FaMagic,
  FaChild,
  FaHandHoldingMedical,
  FaSmile,
  FaClipboardList,
  FaCheckCircle,
} from "react-icons/fa";

const services = [
  {
    icon: FaTooth,
    titleKey: "svc_rct_title",
    descKey: "svc_rct_desc",
    featureKeys: ["svc_rct_f1", "svc_rct_f2", "svc_rct_f3", "svc_rct_f4"],
  },
  {
    icon: FaSmile,
    titleKey: "svc_cleaning_title",
    descKey: "svc_cleaning_desc",
    featureKeys: ["svc_cleaning_f1", "svc_cleaning_f2", "svc_cleaning_f3", "svc_cleaning_f4"],
  },
  {
    icon: FaClipboardList,
    titleKey: "svc_restorative_title",
    descKey: "svc_restorative_desc",
    featureKeys: ["svc_restorative_f1", "svc_restorative_f2", "svc_restorative_f3", "svc_restorative_f4"],
  },
  {
    icon: FaMagic,
    titleKey: "svc_cosmetic_title",
    descKey: "svc_cosmetic_desc",
    featureKeys: ["svc_cosmetic_f1", "svc_cosmetic_f2", "svc_cosmetic_f3", "svc_cosmetic_f4"],
  },
  {
    icon: FaTeethOpen,
    titleKey: "svc_extraction_title",
    descKey: "svc_extraction_desc",
    featureKeys: ["svc_extraction_f1", "svc_extraction_f2", "svc_extraction_f3", "svc_extraction_f4"],
  },
  {
    icon: FaChild,
    titleKey: "svc_kids_title",
    descKey: "svc_kids_desc",
    featureKeys: ["svc_kids_f1", "svc_kids_f2", "svc_kids_f3", "svc_kids_f4"],
  },
  {
    icon: FaHandHoldingMedical,
    titleKey: "svc_counselling_title",
    descKey: "svc_counselling_desc",
    featureKeys: ["svc_counselling_f1", "svc_counselling_f2", "svc_counselling_f3", "svc_counselling_f4"],
  },
];

export default function ServicesPage() {
  const { t } = useLanguage();
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              {t("services_page_badge")}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              {t("services_page_title_1")} <span className="text-teal-600">{t("services_page_title_2")}</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              {t("services_page_subtitle")}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.titleKey} delay={0.1}>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-5 gap-8 items-center p-8 rounded-3xl ${
                    i % 2 === 0 ? "bg-teal-50" : "bg-gray-100"
                  }`}
                >
                  {/* Icon & Title */}
                  <div className={`lg:col-span-2 ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
                      <service.icon className="text-3xl text-teal-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-dark">{t(service.titleKey)}</h3>
                    <p className="mt-3 text-gray-500 leading-relaxed">{t(service.descKey)}</p>
                  </div>

                  {/* Features */}
                  <div className={`lg:col-span-3 ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h4 className="font-semibold text-dark mb-4">{t("whats_included")}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.featureKeys.map((fk) => (
                          <div key={fk} className="flex items-center gap-2">
                            <FaCheckCircle className="text-teal-500 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{t(fk)}</span>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="inline-block mt-6 bg-teal-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-500 transition-colors"
                      >
                        {t("book_this_service")}
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-white">{t("svc_cta_title")}</h2>
            <p className="mt-4 text-teal-100 text-lg">
              {t("svc_cta_desc")}
            </p>
            <Link
              href="/contact"
              className="inline-block mt-8 bg-white text-teal-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-colors duration-200 shadow-xl"
            >
              {t("svc_cta_btn")}
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
