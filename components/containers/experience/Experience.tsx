import React from "react";
import Image from "next/image";

import Upwork from "@/assets/companies/upwork.png";
import Trello from "@/assets/companies/trello.png";
import Zoom from "@/assets/companies/zoom.png";
import Zapier from "@/assets/companies/zapier.png";

const experiences = [
  {
    year: "2020 - 2022",
    role: "Frontend Developer",
    companyLogo: Upwork,
    desc: "Builds responsive and high-performance web applications with clean, maintainable code. Expert in translating UI/UX designs into pixel-perfect interfaces using modern frameworks. Focused on optimizing performance, accessibility, and seamless user experiences",
  },
  {
    year: "2020 - 2022",
    role: "Frontend Developer",
    companyLogo: Trello,
    desc: "Builds responsive and high-performance web applications with clean, maintainable code. Expert in translating UI/UX designs into pixel-perfect interfaces using modern frameworks. Focused on optimizing performance, accessibility, and seamless user experiences",
  },
  {
    year: "2020 - 2022",
    role: "Frontend Developer",
    companyLogo: Zoom,
    desc: "Builds responsive and high-performance web applications with clean, maintainable code. Expert in translating UI/UX designs into pixel-perfect interfaces using modern frameworks. Focused on optimizing performance, accessibility, and seamless user experiences",
  },
  {
    year: "2020 - 2022",
    role: "Frontend Developer",
    companyLogo: Zapier,
    desc: "Builds responsive and high-performance web applications with clean, maintainable code. Expert in translating UI/UX designs into pixel-perfect interfaces using modern frameworks. Focused on optimizing performance, accessibility, and seamless user experiences",
  },
];

export default function Experience() {
  return (
    <div className="main-spacing py-20">
      <div className="flex flex-col items-center gap-2 mb-6 md:mb-16">
        <h2 className="section-title text-center text-neutral-400">
          EXPERIENCE
        </h2>
        <h1 className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px] text-white">
          PROFESIONAL WORK
        </h1>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-40 bottom-40 md:top-30 md:bottom-30 w-px bg-neutral-800 transform md:-translate-x-1/2" />

        <div className="flex flex-col gap-4">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className="relative flex items-center justify-between md:justify-normal w-full"
              >
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-black border border-neutral-800 text-primary-200 text-sm md:text-md font-bold z-10">
                  {idx + 1}
                </div>

                <div
                  className={`w-full md:w-[45%] ml-12 md:ml-0 ${isEven ? "md:ml-auto" : "md:mr-auto"}`}
                >
                  <div className="p-4 md:p-6 rounded-2xl border border-neutral-800 hover:border-neutral-700 transition-colors">
                    <div className="flex flex-col md:flex-row md:justify-between">
                      {" "}
                      <div>
                        <span className="text-neutral-400 text-sm md:text-lg">
                          {exp.year}
                        </span>
                        <h3 className="text-neutral-25 text-base md:text-2xl font-bold">
                          {exp.role}
                        </h3>
                      </div>
                      <div className="">
                        <Image
                          src={exp.companyLogo}
                          alt="Company Logo"
                          className="h-auto w-19 md:w-28.5 object-contain"
                        />
                      </div>
                    </div>{" "}
                    <p className="mt-6 text-neutral-400 text-sm md:text-base leading-relaxed">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
