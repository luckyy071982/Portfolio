import React from "react";
import Image from "next/image";
import AvatarMe from "@/assets/icons/AvatarMe.png";
import Avatar from "@/assets/icons/Avatar.png";
import StarMe from "@/assets/icons/StarMe.png";
import Star from "@/assets/icons/Star.png";
import { Button } from "@/components/ui/button";

export default function Working() {
  const talentData = [
    {
      title: "WORKING WITH ME",
      avatar: AvatarMe,
      skills: [
        "React Expert",
        "Precise Website Implementation",
        "TypeScript Proficiency",
        "Clean, Maintainable Code",
        "Responsive Website Development",
        "UI Design Proficiency (Figma)",
      ],
    },
    {
      title: "ANOTHER TALENT",
      avatar: Avatar,
      skills: [
        "Basic React Knowledge",
        "Inconsistent Design Translation",
        "Little to No TypeScript Knowledge",
        "Unstructured Code",
        "Inconsistent Responsiveness",
        "No Design Skills",
      ],
    },
  ];

  return (
    <div className="main-spacing">
      {" "}
      <div className="flex flex-col items-center gap-2">
        <h2 className="section-title text-center">WORKING</h2>
        <h1 className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px]">
          WHY CHOOSE ME?
        </h1>
      </div>
      <div className="mt-6 md:mt-12 flex flex-col md:flex-row gap-12 md:gap-20">
        {" "}
        {/* Tambah gap-12 agar ada jarak antar section */}
        {talentData.map((section, idx) => (
          <div key={idx} className="flex flex-col gap-6 items-center w-full">
            {/* Bagian Judul dan Avatar */}
            <h3 className="font-bold text-xl text-center text-neutral-25 md:text-[28px]">
              {section.title}
            </h3>
            <Image
              src={section.avatar}
              alt={section.title}
              className="w-[60px] h-auto"
            />

            {/* List Poin-poin */}
            <div className="w-full flex flex-col gap-6">
              {section.skills.map((skill, skillIdx) => (
                <React.Fragment key={skillIdx}>
                  <div className="w-full flex items-center gap-3">
                    <Image
                      src={section.avatar === Avatar ? Star : StarMe}
                      alt="StarIcon"
                      className="w-[32px] h-auto"
                    />
                    <p
                      className={`font-bold text-base md:text-xl ${
                        section.avatar === Avatar
                          ? "text-neutral-400"
                          : "text-neutral-25"
                      }`}
                    >
                      {skill}
                    </p>
                  </div>
                  {skillIdx !== section.skills.length - 1 && (
                    <hr className="border-neutral-800" />
                  )}
                  {skillIdx === section.skills.length - 1 &&
                    section.avatar === AvatarMe && (
                      <hr className="border-neutral-800 md:hidden" />
                    )}
                </React.Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 md:mt-12 flex justify-center">
        {" "}
        <Button className=" p-6">HIRE ME</Button>
      </div>
    </div>
  );
}
