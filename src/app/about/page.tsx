"use client";

import Image from "next/image";
import Link from "next/link";
import AnimateOnScroll from "@/components/AnimateOnScroll";
import { FaGraduationCap, FaBriefcase, FaCertificate, FaHeart } from "react-icons/fa";

const experience = [
  {
    role: "Dentist",
    clinic: "Dr. Kanchan's Dental Care Centre",
    location: "Shashtri Nagar, Delhi",
    period: "Feb 2026 – Present",
    current: true,
  },
  {
    role: "Dentist",
    clinic: "Gupta Multispeciality Dental Clinic",
    location: "Ashok Vihar, Delhi",
    period: "May 2025 – Jan 2026",
  },
  {
    role: "Consultant Doctor",
    clinic: "Ryan Skin & Hair Transplant Clinic",
    location: "Pitampura, New Delhi",
    period: "Apr 2024 – Oct 2024",
  },
  {
    role: "Dentist",
    clinic: "Mata Maya Devi Charitable Centre",
    location: "Dwarka Mor, New Delhi",
    period: "Sept 2023 – Mar 2024",
  },
  {
    role: "Dental Staff",
    clinic: "Dental Home Academy",
    location: "Janakpuri East, New Delhi",
    period: "Apr 2023 – Sept 2023",
  },
];

const skills = [
  "RCT (Anterior & Posterior)",
  "Restorative Dentistry",
  "Atraumatic Extraction",
  "Treatment Planning",
  "Patient Counselling",
  "Esthetic Restoration",
  "Teeth Cleaning & Bleaching",
  "Handling Pediatric Patients",
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-teal-50 via-white to-teal-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center">
            <span className="inline-block bg-teal-100 text-teal-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              About
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-dark">
              Meet <span className="text-teal-600">Dr. Oshika Rai</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              A passionate dental professional dedicated to providing the highest quality care 
              with warmth and compassion.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Photos */}
            <AnimateOnScroll>
              <div className="space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="/images/dr-oshika-hero.jpg"
                    alt="Dr. Oshika Rai - Professional Portrait"
                    width={600}
                    height={700}
                    className="object-cover w-full"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/dr-oshika-working.jpg"
                      alt="Dr. Oshika performing dental procedure"
                      width={300}
                      height={250}
                      className="object-cover w-full h-[200px]"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/dr-oshika-reading.jpg"
                      alt="Dr. Oshika studying"
                      width={300}
                      height={250}
                      className="object-cover w-full h-[200px]"
                    />
                  </div>
                </div>

              </div>
            </AnimateOnScroll>

            {/* Bio */}
            <AnimateOnScroll delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-dark mb-2">Dr. Oshika Rai</h2>
                <p className="text-teal-600 font-medium text-lg mb-6">BDS — Dental Surgeon</p>
                
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Dr. Oshika Rai is a passionate dental professional committed to fostering patient 
                    relationships and providing high-quality care in every scenario. With strong expertise 
                    in patient assessment, problem-solving, and establishing patient comfort as a priority, 
                    she has built a reputation for gentle and thorough dental care.
                  </p>
                  <p>
                    With experience across multiple clinics in Delhi NCR, Dr. Oshika has 
                    developed comprehensive skills in root canal treatment, restorative dentistry, 
                    cosmetic procedures, and pediatric dental care. She is well-versed with advanced 
                    techniques including LASER-assisted procedures.
                  </p>
                  <p>
                    Her approach combines clinical excellence with genuine empathy — ensuring every 
                    patient feels heard, comfortable, and confident in their treatment plan.
                  </p>
                </div>

                {/* Skills */}
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-dark mb-4">Clinical Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="inline-block mt-8 bg-teal-600 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-teal-500 transition-colors duration-200"
                >
                  Book a Consultation
                </Link>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark">Education & Certifications</h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <AnimateOnScroll>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <FaGraduationCap className="text-teal-600 text-xl" />
                </div>
                <h3 className="font-semibold text-dark text-lg">Bachelor of Dental Surgery</h3>
                <p className="text-gray-500 mt-1">Rama Dental College, Kanpur</p>
                <p className="text-teal-600 text-sm mt-1">2017 – 2021</p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.1}>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <FaBriefcase className="text-teal-600 text-xl" />
                </div>
                <h3 className="font-semibold text-dark text-lg">Dental Internship</h3>
                <p className="text-gray-500 mt-1">Rama Dental College, Kanpur</p>
                <p className="text-teal-600 text-sm mt-1">2021 – 2022</p>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <div className="bg-white rounded-2xl p-6 shadow-sm h-full">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
                  <FaCertificate className="text-teal-600 text-xl" />
                </div>
                <h3 className="font-semibold text-dark text-lg">DCI Certifications</h3>
                <p className="text-gray-500 mt-1 text-sm">
                  Early Childhood Caries • Magnification in Endodontics • Medical History & Implants
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark">Professional Experience</h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Timeline */}
            <div className="space-y-0">
              {experience.map((exp, i) => (
                <AnimateOnScroll key={exp.clinic} delay={i * 0.1}>
                  <div className="flex gap-6">
                    {/* Timeline line */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-4 h-4 rounded-full flex-shrink-0 ${
                          exp.current ? "bg-teal-600 ring-4 ring-teal-100" : "bg-teal-300"
                        }`}
                      />
                      {i < experience.length - 1 && (
                        <div className="w-0.5 h-full bg-teal-100 min-h-[60px]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-8">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-dark">{exp.role}</h3>
                        {exp.current && (
                          <span className="bg-teal-100 text-teal-700 text-xs px-2 py-0.5 rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-teal-600 font-medium text-sm">{exp.clinic}</p>
                      <p className="text-gray-500 text-sm">{exp.location}</p>
                      <p className="text-gray-400 text-xs mt-1">{exp.period}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            {/* Treatment Images */}
            <AnimateOnScroll delay={0.2}>
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/dr-oshika-treatment-1.jpg"
                    alt="Dr. Oshika performing treatment"
                    width={500}
                    height={350}
                    className="object-cover w-full h-[220px]"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/dr-oshika-treatment-2.jpg"
                    alt="Dental treatment in progress"
                    width={500}
                    height={350}
                    className="object-cover w-full h-[220px]"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/dr-oshika-treatment-3.jpg"
                    alt="Dental procedure by Dr. Oshika"
                    width={500}
                    height={350}
                    className="object-cover w-full h-[220px]"
                  />
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">What Drives Dr. Oshika</h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FaHeart,
                title: "Patient-First Approach",
                desc: "Every treatment begins with understanding your needs and ensuring you feel comfortable and informed.",
              },
              {
                icon: FaGraduationCap,
                title: "Continuous Learning",
                desc: "Staying updated with the latest dental techniques and technologies through conferences and certifications.",
              },
              {
                icon: FaBriefcase,
                title: "Clinical Excellence",
                desc: "Bringing precision, care, and years of hands-on experience to every procedure.",
              },
            ].map((v, i) => (
              <AnimateOnScroll key={v.title} delay={i * 0.15}>
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <v.icon className="text-2xl text-teal-200" />
                  </div>
                  <h3 className="text-lg font-semibold">{v.title}</h3>
                  <p className="mt-2 text-teal-100 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
