"use client";

import Link from "next/link";
import Image from "next/image";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { motion } from "framer-motion";
import {
  FaTooth,
  FaTeethOpen,
  FaMagic,
  FaChild,
  FaHandHoldingMedical,
  FaSmile,
  FaStar,
  FaQuoteLeft,
} from "react-icons/fa";

const services = [
  { icon: FaTooth, title: "Root Canal Treatment", desc: "Expert RCT for both anterior and posterior teeth with minimal discomfort." },
  { icon: FaSmile, title: "Teeth Cleaning & Bleaching", desc: "Professional cleaning and whitening for a brighter, healthier smile." },
  { icon: FaMagic, title: "Cosmetic Dentistry", desc: "Esthetic restorations that blend seamlessly with your natural teeth." },
  { icon: FaTeethOpen, title: "Tooth Extraction", desc: "Gentle, atraumatic extractions for a comfortable experience." },
  { icon: FaChild, title: "Kids Dentistry", desc: "Friendly, patient care specially designed for children." },
  { icon: FaHandHoldingMedical, title: "Patient Counselling", desc: "Personalized treatment planning and guidance for your dental health." },
];

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Dr. Oshika made my root canal treatment completely painless. I was so anxious before, but she made me feel comfortable throughout. Highly recommend!",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    text: "Best dental experience I've ever had. The teeth cleaning was thorough and Dr. Oshika explained everything step by step. My smile has never looked better!",
    rating: 5,
  },
  {
    name: "Anita Gupta",
    text: "My 6-year old was terrified of dentists, but Dr. Oshika handled her so gently. Now my daughter actually looks forward to dental visits!",
    rating: 5,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                Dental Surgeon
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark leading-tight">
                Your Smile,{" "}
                <span className="text-teal-600">Our Passion</span>
              </h1>
              <p className="mt-6 text-lg text-gray-500 leading-relaxed max-w-lg">
                Dr. Oshika Rai brings expertise, warmth, and a gentle touch to every dental visit. 
                Quality care that puts your comfort first.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="bg-teal-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-teal-500 transition-all duration-200 shadow-lg shadow-teal-200 hover:shadow-xl hover:shadow-teal-200"
                >
                  Book a Consultation
                </Link>
                <Link
                  href="/services"
                  className="border-2 border-teal-600 text-teal-600 px-8 py-3.5 rounded-full font-semibold hover:bg-teal-50 transition-colors duration-200"
                >
                  View Services
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-teal-600">3+</div>
                  <div className="text-sm text-gray-500 mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">1000+</div>
                  <div className="text-sm text-gray-500 mt-1">Happy Patients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-teal-600">4+</div>
                  <div className="text-sm text-gray-500 mt-1">Clinics Worked</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
                <div className="absolute inset-0 bg-teal-200 rounded-[2rem] rotate-3" />
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl">
                  <Image
                    src="/images/dr-oshika-hero.jpg"
                    alt="Dr. Oshika Rai - Dentist"
                    width={500}
                    height={667}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <FaStar className="text-teal-600 text-xl" />
                </div>
                <div>
                  <div className="font-bold text-dark">4.9 / 5.0</div>
                  <div className="text-xs text-gray-500">Patient Rating</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 50L48 45C96 40 192 30 288 35C384 40 480 60 576 65C672 70 768 60 864 50C960 40 1056 30 1152 35C1248 40 1344 60 1392 70L1440 80V100H0V50Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              Comprehensive Dental Care
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              From routine checkups to advanced procedures, we provide a full range of dental services 
              with a focus on your comfort.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <AnimateOnScroll key={service.title} delay={i * 0.1}>
                <div className="group p-6 rounded-2xl border border-gray-100 hover:border-teal-200 hover:shadow-lg hover:shadow-teal-50 transition-all duration-300">
                  <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-100 transition-colors duration-300">
                    <service.icon className="text-2xl text-teal-600" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-dark">{service.title}</h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{service.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-500 transition-colors"
            >
              View All Services
              <span className="text-xl">→</span>
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimateOnScroll>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/dr-oshika-working.jpg"
                    alt="Dr. Oshika Rai performing dental procedure"
                    width={600}
                    height={400}
                    className="object-cover w-full h-[400px]"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-3">
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/dr-oshika-treatment-1.jpg"
                      alt="Dr. Oshika performing treatment"
                      width={200}
                      height={200}
                      className="object-cover w-full h-[140px]"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/dr-oshika-treatment-2.jpg"
                      alt="Dental treatment in progress"
                      width={200}
                      height={200}
                      className="object-cover w-full h-[140px]"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/dr-oshika-treatment-3.jpg"
                      alt="Dental procedure by Dr. Oshika"
                      width={200}
                      height={200}
                      className="object-cover w-full h-[140px]"
                    />
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-teal-600 text-white rounded-2xl p-4 shadow-xl">
                  <div className="text-2xl font-bold">3+</div>
                  <div className="text-xs opacity-90">Years of</div>
                  <div className="text-xs opacity-90">Excellence</div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                About Dr. Oshika
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-dark">
                Passionate About Your{" "}
                <span className="text-teal-600">Dental Health</span>
              </h2>
              <p className="mt-4 text-gray-500 leading-relaxed">
                Dr. Oshika Rai (BDS) is a dedicated dental professional with strong expertise in 
                patient assessment, problem-solving, and establishing patient comfort as a priority. 
                With experience across multiple clinics in Delhi NCR, she brings a unique blend of 
                clinical skill and genuine care.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Bachelor of Dental Surgery (BDS)",
                  "Expert in Root Canal Treatment",
                  "Specialized in Cosmetic Dentistry",
                  "Gentle approach with pediatric patients",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-600">
                    <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-teal-600 text-xs">✓</span>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-block mt-8 bg-teal-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-teal-500 transition-colors duration-200"
              >
                Know More About Dr. Oshika
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-14">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-dark">
              What Our Patients Say
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={t.name} delay={i * 0.15}>
                <div className="bg-teal-50 rounded-2xl p-6 h-full flex flex-col">
                  <FaQuoteLeft className="text-teal-300 text-2xl mb-4" />
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">
                    {t.text}
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-200 rounded-full flex items-center justify-center">
                      <span className="text-teal-700 font-bold text-sm">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-dark text-sm">{t.name}</div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <FaStar key={j} className="text-yellow-400 text-xs" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Ready to Transform Your Smile?
            </h2>
            <p className="mt-4 text-teal-100 text-lg max-w-2xl mx-auto">
              Take the first step towards a healthier, brighter smile. 
              Fill in your details and Dr. Oshika will personally reach out to you.
            </p>
            <Link
              href="/contact"
              className="inline-block mt-8 bg-white text-teal-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-colors duration-200 shadow-xl"
            >
              Book a Consultation
            </Link>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
