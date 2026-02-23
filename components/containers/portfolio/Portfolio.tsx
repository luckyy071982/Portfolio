import React from "react";
import Image from "next/image";
import Work1 from "@/assets/portfolio/work1.png";
import Work2 from "@/assets/portfolio/work2.png";
import Work3 from "@/assets/portfolio/work3.png";
import Work4 from "@/assets/portfolio/work4.png";
import Work5 from "@/assets/portfolio/work5.png";
import Work6 from "@/assets/portfolio/work6.png";

const portfolioData = [
  {
    id: 1,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work1,
  },
  {
    id: 2,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work2,
  },
  {
    id: 3,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work3,
  },
  {
    id: 4,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work4,
  },
  {
    id: 5,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work5,
  },
  {
    id: 6,
    title: "Dashboard SaaS Task Management",
    description:
      "Lorem ipsum dolor sit amet consectetur. Aenean sed commodo aenean nunc lobortis.",
    image: Work6,
  },
];

export default function Portfolio() {
  return (
    <div className="main-spacing py-20">
      {/* Header Section */}
      <div className="flex flex-col items-center gap-2 mb-6 md:mb-16">
        <h2 className="section-title text-center text-neutral-400">
          PORTFOLIO
        </h2>
        <h1 className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px] text-white">
          SELECTED WORK
        </h1>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-y-8 gap-x-5 md:gap-y-12">
        {portfolioData.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col gap-3 cursor-pointer"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden rounded-[32px] aspect-[4/3] w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority={item.id <= 3}
              />
            </div>

            {/* Content Section */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-[20px] md:text-[24px] text-neutral-50 transition-colors group-hover:text-white">
                {item.title}
              </h3>
              <p className="font-normal text-[14px] md:text-[16px] text-neutral-400 leading-relaxed max-w-[90%]">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
