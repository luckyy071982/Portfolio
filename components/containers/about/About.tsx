import React from "react";
import Image from "next/image";
import ArrowRight from "@/assets/images/ArrowRight.png";
import About1 from "@/assets/images/About1.png";
import About2 from "@/assets/images/About2.png";
import About3 from "@/assets/images/About3.png";

export default function About() {
  return (
    <section className="relative">
      <div className="main-spacing flex flex-col gap-4 items-center">
        <h2 className="section-title text-center">ABOUT</h2>
        <p className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px]">
          CRAFTING SEAMLESS <br className="hidden md:block" />
          <span className="text-primary-200">HIGH-PERFORMANCE WEB</span>{" "}
          EXPERIENCES
        </p>
        <p className="font-medium text-base text-center text-neutral-400 md:text-xl mt-4 md:mt-16">
          I love turning designs into interactive, high-performance websites.
          With a keen eye for detail and a deep understanding of frontend
          technologies, I create smooth and visually appealing user experiences.
        </p>
      </div>
      <div className="w-full md:absolute md:-z-10 md:-top-10 md:mt-20">
        <div className="flex justify-center gap-10 md:gap-110">
          <div className="pb-4 md:pb-10">
            <Image
              src={About1}
              alt="About1"
              className="w-[170px] md:w-[238px] h-auto"
            />
          </div>
          <div className="flex items-end">
            <Image
              src={About2}
              alt="About2"
              className="w-[134px] md:w-[250px] h-auto"
            />
          </div>
        </div>
        <div className="flex justify-end md:justify-center md:ml-62 md:mt-10  w-full mt-4 pr-20">
          <Image
            src={About3}
            alt="About3"
            className="w-[132px] md:w-[117px] h-auto"
          />
        </div>
      </div>
      <div className="relative w-full z-10 -bottom-5 px-4 sm:px-15 md:hidden mb-10">
        <Image
          src={ArrowRight}
          alt="ArrowRight"
          className="w-17.5 sm:w-20 h-auto absolute bottom-0 left-0"
        />
      </div>
    </section>
  );
}
