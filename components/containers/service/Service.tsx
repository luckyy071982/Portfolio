import Image from "next/image";
import Monitor from "@/assets/icons/Monitor.png";
import React from "react";

export default function Service() {
  const services = [
    {
      id: "01",
      icon: Monitor,
      title: "Custom Website Development",
      description:
        "Building responsive, fast, and scalable websites tailored to your needs.",
    },
    {
      id: "02",
      icon: Monitor,
      title: "Web Performance Optimization",
      description:
        "Enhancing website speed, SEO, and overall performance for better user experience.",
    },
    {
      id: "03",
      icon: Monitor,
      title: "Website Maintenance & Debugging",
      description:
        "Fixing bugs, improving UI, and ensuring smooth performance over time.",
    },
  ];

  return (
    <div className="main-spacing">
      <div>
        {" "}
        <h2 className="section-title">SERVICE</h2>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full">
            <h1 className="font-extrabold text-[32px] md:text-5xl leading-[46px] md:leading-[60px]">
              MY SERVICE EXPERTISE
            </h1>
          </div>
          <div className="w-max-[504px] md:text-right font-medium text-base text-neutral-400 md:text-xl">
            Creating modern, intuitive, and visually consistent web experiences
            that align with industry trends and user expectations.
          </div>
        </div>
        <div>
          <div className="grid grid-cols gap-5 md:grid-cols-3 md:gap-10 mt-5">
            {services.map((service) => (
              <div key={service.id} className="flex flex-col gap-2 max-w-93">
                <div className="font-semibold text-base md:text-xl text-neutral-400">
                  {service.id}
                </div>
                <div>
                  <hr className="border-neutral-800 mb-1" />
                </div>
                <div>
                  <Image src={service.icon} alt={service.title} width={32} />
                </div>
                <div className="font-semibold text-xl md:text-[28px] text-white">
                  {service.title}
                </div>
                <div className="font-normal text-base md:text-xl text-neutral-400">
                  {service.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
