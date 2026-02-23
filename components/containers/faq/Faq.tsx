import React from "react";
import Image from "next/image";
import StarMe from "@/assets/icons/StarMe.png";

const faqData = [
  {
    question: "What technologies do you specialize in?",
    answer:
      "I specialize in React.js, Next.js, Vue.js, Tailwind CSS, and TypeScript, ensuring high-performance, scalable, and maintainable web applications.",
  },
  {
    question: "Do you work on both design and development?",
    answer:
      "I focus primarily on frontend development, translating UI/UX designs into responsive and interactive web experiences. However, I collaborate closely with designers to ensure a seamless user experience.",
  },
  {
    question: "Can you optimize an existing website for better performance?",
    answer:
      "Yes! I can analyze, debug, and optimize websites to improve speed, accessibility, and SEO, using best practices like lazy loading, code splitting, and performance monitoring.",
  },
  {
    question: "Do you take freelance or contract-based projects?",
    answer:
      "Yes! I am open to freelance, contract, and full-time opportunities, depending on the project scope and requirements. Feel free to reach out!",
  },
  {
    question: "How do you approach a new project?",
    answer:
      "I start by understanding the project goals and requirements, followed by wireframing or UI implementation, then development, testing, and deployment—ensuring a smooth and efficient workflow.",
  },
  {
    question: "How can we collaborate?",
    answer:
      "You can contact me via email, LinkedIn, or GitHub. I usually begin with a consultation to discuss your needs, then propose a plan to bring your vision to life. Let’s create something awesome together!",
  },
];

export default function Faq() {
  return (
    <div className="main-spacing py-20">
      {/* Header Section */}
      <div className="flex flex-col items-center gap-2 mb-10 md:mb-16">
        <h2 className="section-title text-center text-lime-400 font-medium tracking-widest">
          FAQ
        </h2>
        <h1 className="font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px] text-center max-w-[802px] text-white">
          FREQUENTLY ASKED QUESTIONS
        </h1>
      </div>

      {/* FAQ Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20">
        {faqData.map((item, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 py-4 border-b border-neutral-800 last:border-none md:border-b md:[&:nth-last-child(-n+2)]:border-none"
          >
            {/* Question Header */}
            <div className="flex flex-col gap-2 md:gap-6">
              <div className="flex items-start gap-3">
                <Image
                  src={StarMe}
                  alt="Star Icon"
                  width={24}
                  height={24}
                  className="object-contain"
                />
                <h3 className="font-bold text-[24px] text-white leading-tight">
                  {item.question}
                </h3>
              </div>
            </div>
            {/* Answer */}
            <p className="font-medium text-[14px] md:text-[16px] text-neutral-400 leading-relaxed">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
