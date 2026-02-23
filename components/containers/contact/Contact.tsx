import React from "react";
import Image from "next/image";

// Import Assets berdasarkan Gambar 3
import ContactImg from "@/assets/images/Contact.png";
import DribbleIcon from "@/assets/icons/Dribble.png";
import InstagramIcon from "@/assets/icons/Instagram.png";
import LinkedinIcon from "@/assets/icons/Linkedin.png";

export default function Contact() {
  return (
    <div className="main-spacing  flex flex-col md:flex-row md:items-start md:gap-[122px]">
      <div className="relative max-w-[420px] w-full mb-12 md:mb-0">
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[32px]">
          <Image
            src={ContactImg}
            alt=""
            fill
            className="object-cover grayscale"
          />

          <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center gap-6 z-10">
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image src={DribbleIcon} alt="Dribble" width={48} height={48} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src={InstagramIcon}
                  alt="Instagram"
                  width={48}
                  height={48}
                />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Image
                  src={LinkedinIcon}
                  alt="Linkedin"
                  width={48}
                  height={48}
                />
              </a>
            </div>

            <div className="text-center">
              <h3 className="text-white font-bold text-xl mb-1">
                Lucky Yulianto
              </h3>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-lime-400"></div>
                <p className="text-white text-sm font-medium">
                  Available for Work
                </p>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
        </div>
      </div>

      <div className="w-full">
        <div className="mb-10">
          <h2 className="section-title text-lime-400 font-medium">CONTACT</h2>
          <h1 className="text-white font-extrabold text-[32px] leading-[46px] md:text-5xl md:leading-[60px]">
            LET’S GET IN TOUCH
          </h1>
        </div>

        <form className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <label className="text-white font-medium">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="bg-transparent border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-lime-400 transition-all w-full placeholder:text-neutral-600"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-white font-medium">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="bg-transparent border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-lime-400 transition-all w-full placeholder:text-neutral-600"
            />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-white font-medium">Message</label>
            <textarea
              rows={5}
              placeholder="Tell me about your project"
              className="bg-transparent border border-neutral-800 rounded-2xl p-4 text-white focus:outline-none focus:border-lime-400 transition-all w-full resize-none placeholder:text-neutral-600"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-lime-400 hover:bg-lime-500 text-black font-bold py-5 rounded-full transition-all mt-4 text-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
