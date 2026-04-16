"use client";

import Link from "next/link";
import Image from "next/image";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const cases = [
  {
    src: "/images/gallery/ba-case-1.jpg",
    label: "Teeth Cleaning & Scaling",
  },
  {
    src: "/images/gallery/ba-case-2.jpg",
    label: "Dental Cleaning — 1st Sitting Results",
  },
  {
    src: "/images/gallery/ba-case-3.jpg",
    label: "Teeth Cleaning & Polishing",
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              Results
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              Before &amp; After <span className="text-teal-600">Gallery</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              See the transformations! Drag the slider to compare before and after results 
              from real dental procedures.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info banner */}
          <AnimateOnScroll>
            <div className="bg-teal-50 rounded-2xl p-6 mb-12 text-center">
              <p className="text-teal-700 text-sm">
                Real before &amp; after results from actual dental procedures (shared with patient consent).
              </p>
            </div>
          </AnimateOnScroll>

          <div className="max-w-5xl mx-auto">
            <AnimateOnScroll>
              <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100">
                <div className="grid grid-cols-3 gap-4">
                  {cases.map((c) => (
                    <div key={c.label} className="relative">
                      <Image
                        src={c.src}
                        alt={c.label}
                        width={400}
                        height={500}
                        className="w-full h-[500px] object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                        <h3 className="text-white text-sm font-semibold text-center">{c.label}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-white">
              Want Results Like These?
            </h2>
            <p className="mt-4 text-teal-100 text-lg">
              Every smile transformation starts with a simple consultation. 
              Let Dr. Oshika help you achieve the smile you deserve.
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
