import React from "react";
import Image from "next/image";

// Import Assets
import Upwork from "@/assets/companies/upwork.png";
import Trello from "@/assets/companies/trello.png";
import Zoom from "@/assets/companies/zoom.png";
import Zapier from "@/assets/companies/zapier.png";

const testimonials = [
  {
    name: "Thom Haye",
    role: "Project Manager",
    companyLogo: Upwork,
    rating: 5,
    content:
      "Highly skilled frontend developer with an eye for design. Transformed our wireframes into a seamless and responsive web experience. Highly recommended!",
  },
  {
    name: "Emily Carter",
    role: "Head of Product",
    companyLogo: Trello,
    rating: 5,
    content:
      "An absolute pleasure to work with! Delivered a stunning, high-performance website that exceeded expectations. Attention to detail and problem-solving skills are top-notch!",
  },
  {
    name: "Sarah Lee",
    role: "Engineering Manager",
    companyLogo: Zapier,
    rating: 5,
    content:
      "An exceptional frontend developer with a deep understanding of UI/UX principles. The ability to translate design into pixel-perfect code is truly impressive. A valuable asset to any team!",
  },
  {
    name: "Michael Brown",
    role: "Lead Developer",
    companyLogo: Zoom,
    rating: 5,
    content:
      "A pleasure to collaborate with! Writes clean, maintainable code while effectively working with designers and backend engineers. Outstanding work!",
  },
];

export default function Testimonials() {
  return (
    <section className="main-spacing">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-2 mb-6 md:mb-16">
          <h2 className="section-title text-center text-neutral-400">
            EXPERIENCE
          </h2>
          <h1 className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px] text-white">
            PROFESIONAL WORK
          </h1>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="border border-neutral-800/50 rounded-[32px] p-8 md:p-10 flex flex-col gap-6 hover:border-neutral-700 transition-colors duration-300"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white text-xl md:text-2xl font-bold tracking-tight">
                    {item.name}
                  </h3>
                  <p className="text-neutral-500 text-sm md:text-base mt-1">
                    {item.role}
                  </p>
                </div>
                <div className="relative h-6 w-24 md:h-8 md:w-28">
                  <Image
                    src={item.companyLogo}
                    alt={`${item.name} company logo`}
                    fill
                    className="object-contain object-right opacity-90"
                  />
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex gap-1">
                {[...Array(item.rating)].map((_, i) => (
                  <span key={i} className="text-[#FF7A00] text-xl">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-neutral-400 leading-relaxed text-base md:text-lg font-light">
                &quot;{item.content}&quot;
              </p>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12 md:mt-16">
          <button className="group w-14 h-14 rounded-full border border-neutral-800 flex items-center justify-center hover:bg-neutral-900 transition-all">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-neutral-600 group-hover:text-white transition-colors"
              strokeWidth="2"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <button className="group w-14 h-14 rounded-full border border-neutral-800 flex items-center justify-center bg-[#0D0D0D] hover:bg-[#7FFF00] transition-all duration-300">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className="text-[#7FFF00] group-hover:text-black transition-colors"
              strokeWidth="2"
            >
              <path d="M5 12h14m-7 7 7-7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
