"use client";

import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

const cases = [
  {
    beforeSrc: "/images/gallery/before-1.svg",
    afterSrc: "/images/gallery/after-1.svg",
    label: "Teeth Whitening & Bleaching",
  },
  {
    beforeSrc: "/images/gallery/before-2.svg",
    afterSrc: "/images/gallery/after-2.svg",
    label: "Root Canal + Crown Restoration",
  },
  {
    beforeSrc: "/images/gallery/before-3.svg",
    afterSrc: "/images/gallery/after-3.svg",
    label: "Composite Restoration",
  },
  {
    beforeSrc: "/images/gallery/before-4.svg",
    afterSrc: "/images/gallery/after-4.svg",
    label: "Smile Makeover",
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
                <strong>How to use:</strong> Drag the slider left or right on each image to compare 
                the before and after results. All images are from actual cases (shared with patient consent).
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cases.map((c, i) => (
              <AnimateOnScroll key={c.label} delay={i * 0.1}>
                <BeforeAfterSlider
                  beforeSrc={c.beforeSrc}
                  afterSrc={c.afterSrc}
                  label={c.label}
                />
              </AnimateOnScroll>
            ))}
          </div>

          {/* Placeholder notice */}
          <AnimateOnScroll>
            <div className="mt-12 bg-gray-100 rounded-2xl p-8 text-center">
              <p className="text-gray-500 text-sm">
                <strong>Note:</strong> These are placeholder images. Actual before &amp; after cases 
                will be updated soon with real patient results (with consent).
              </p>
            </div>
          </AnimateOnScroll>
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
