"use client";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import Image from "next/image";
import Js from "@/assets/skills/Js.png";
import Css from "@/assets/skills/Css.png";
import Html from "@/assets/skills/Html.png";
import ExpressJS from "@/assets/skills/ExpressJS.png";
import Mongodb from "@/assets/skills/Mongodb.png";
import ReactIcon from "@/assets/skills/React.png";
import Typescript from "@/assets/skills/Typescript.png";
import Docker from "@/assets/skills/Docker.png";

interface SkillBarProps {
  label: string;
  targetProgress: number;
}
// Komponen Bar Animasi
const SkillBar = ({ label, targetProgress }: SkillBarProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest) + "%");

  useEffect(() => {
    // Animasi angka 0 ke target
    const animation = animate(count, targetProgress, {
      duration: 2,
      ease: "easeOut",
    });
    return animation.stop;
  }, [count, targetProgress]);

  return (
    <div className="flex items-center justify-center  w-full mb-3 sm:mb-6">
      <div className="flex items-center gap-1 sm:gap-2 w-full">
        <div
          className="relative h-10 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden"
          style={{ width: `${targetProgress}%` }}
        >
          {/* Progress Bar Hijau */}
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: `100%` }}
            transition={{ duration: 2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="h-full bg-primary-300 flex items-center"
            style={{ backgroundColor: "#3A6601" }}
          >
            <span className="text-neutral-25 font-semibold text-[14px] whitespace-nowrap px-4 py-1 sm:px-6 sm:py-4 sm:text-[18px]">
              {label}
            </span>
          </motion.div>
        </div>

        {/* Garis penghubung */}
        <div className="h-px bg-neutral-800 flex-1"></div>
      </div>
      <motion.span className="text-white font-semibold ml-2 min-w-[43px] sm:min-w-[50px] text-right text-[13px] sm:text-[20px]">
        {rounded}
      </motion.span>
    </div>
  );
};

export default function Skills() {
  const skillData = [
    { src: Js, alt: "Js" },
    { src: Css, alt: "Css" },
    { src: Html, alt: "Html" },
    { src: ExpressJS, alt: "ExpressJS" },
    { src: Mongodb, alt: "Mongodb" },
    { src: ReactIcon, alt: "React" },
    { src: Typescript, alt: "Typescript" },
    { src: Docker, alt: "Docker" },
  ];

  // Data progress berdasarkan gambar 4
  const progressData = [
    { label: "React JS", value: 50 },
    { label: "HTML", value: 80 },
    { label: "Tailwind CSS", value: 90 },
    { label: "HTML", value: 100 },
    { label: "Docker", value: 70 },
    { label: "Javascript", value: 90 },
  ];

  return (
    <div className="main-spacing ">
      <div className="flex flex-col md:flex-row gap-10 md:gap-0 sm:items-center ">
        <div className="flex flex-col md:max-w-131">
          <h2 className="section-title">SKILLS</h2>
          <h1 className="font-extrabold text-[32px] md:text-5xl leading-11.5 md:leading-15">
            SKILLS THAT BRING IDEAS TO LIFE
          </h1>
          <div className="grid grid-cols-4 grid-rows-2 gap-6 mt-6 md:mt-14.5 w-fit">
            {skillData.map((skill, index) => (
              <div
                key={index}
                className="flex items-center justify-center border rounded-full w-12 h-12 md:w-16 md:h-16 "
              >
                <Image
                  src={skill.src}
                  alt={skill.alt}
                  className="w-7 h-7 md:w-9 md:h-9 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 py-4">
          {progressData.map((item, index) => (
            <SkillBar
              key={index}
              label={item.label}
              targetProgress={item.value}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
