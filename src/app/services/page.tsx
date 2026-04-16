"use client";

import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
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
    title: "Root Canal Treatment (RCT)",
    desc: "Expert root canal treatment for both anterior and posterior teeth. Using modern techniques and equipment, Dr. Oshika ensures minimal discomfort and maximum preservation of your natural tooth structure.",
    features: ["Anterior & Posterior RCT", "Single-sitting options available", "Post & core treatment", "Minimal discomfort"],
  },
  {
    icon: FaSmile,
    title: "Teeth Cleaning & Bleaching",
    desc: "Professional dental cleaning (scaling) to remove plaque and tartar build-up, followed by advanced bleaching techniques for a noticeably brighter, whiter smile.",
    features: ["Deep scaling & polishing", "Professional-grade bleaching", "Stain removal", "Long-lasting results"],
  },
  {
    icon: FaClipboardList,
    title: "Restorative Dentistry",
    desc: "High-quality dental restorations that restore the function and appearance of damaged teeth. From simple fillings to complex reconstructions.",
    features: ["Composite fillings", "Tooth-colored restorations", "Crown & bridge work", "Complete & partial dentures"],
  },
  {
    icon: FaMagic,
    title: "Cosmetic / Esthetic Dentistry",
    desc: "Transform your smile with advanced cosmetic procedures. Dr. Oshika specializes in esthetic restorations that blend perfectly with your natural teeth.",
    features: ["Smile makeovers", "Esthetic restorations", "Veneer consultations", "Tooth reshaping"],
  },
  {
    icon: FaTeethOpen,
    title: "Tooth Extraction",
    desc: "Gentle, atraumatic extraction techniques that minimize discomfort and promote faster healing. Your comfort is the top priority throughout the procedure.",
    features: ["Atraumatic technique", "Wisdom tooth guidance", "Post-extraction care", "Minimal recovery time"],
  },
  {
    icon: FaChild,
    title: "Kids (Pediatric) Dentistry",
    desc: "Specialized dental care for children in a friendly, non-threatening environment. Dr. Oshika has a natural ability to put young patients at ease.",
    features: ["Child-friendly approach", "Preventive care", "Early detection", "Fun & comfortable visits"],
  },
  {
    icon: FaHandHoldingMedical,
    title: "Patient Counselling & Treatment Planning",
    desc: "Comprehensive dental consultations, personalized treatment plans, and ongoing guidance to help you make informed decisions about your oral health.",
    features: ["Detailed assessment", "Custom treatment plans", "Oral hygiene education", "Follow-up guidance"],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Services
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              Dental Services We <span className="text-teal-600">Offer</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Comprehensive dental care with a gentle, patient-first approach. 
              Every treatment is tailored to your unique needs.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={0.1}>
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
                    <h3 className="text-2xl font-bold text-dark">{service.title}</h3>
                    <p className="mt-3 text-gray-500 leading-relaxed">{service.desc}</p>
                  </div>

                  {/* Features */}
                  <div className={`lg:col-span-3 ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-sm">
                      <h4 className="font-semibold text-dark mb-4">What&apos;s Included:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <FaCheckCircle className="text-teal-500 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Link
                        href="/contact"
                        className="inline-block mt-6 bg-teal-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-teal-500 transition-colors"
                      >
                        Book This Service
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
            <h2 className="text-3xl font-bold text-white">Not Sure What You Need?</h2>
            <p className="mt-4 text-teal-100 text-lg">
              Don&apos;t worry! Fill in your details and Dr. Oshika will guide you through the 
              best treatment options for your dental concerns.
            </p>
            <Link
              href="/contact"
              className="inline-block mt-8 bg-white text-teal-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-colors duration-200 shadow-xl"
            >
              Get a Free Consultation
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
