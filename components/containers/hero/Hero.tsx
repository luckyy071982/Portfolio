import { Button } from "@/components/ui/button";
import Image from "next/image";
import Profile from "@/assets/images/Profile.png";
import ArrowUp from "@/assets/images/ArrowUp.png";
import { Fullscreen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { FaStar } from "react-icons/fa";

const TrustCard = () => (
  <Card className="border">
    <CardContent className="flex flex-col gap-2">
      <h1 className="font-bold text-2xl md:text-[40px]">5.0</h1>
      <div className="flex flex-row gap-1">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} color="#F3993F" size={32} />
        ))}
      </div>
      <p className="font-semi text-xl md:text-[20px] md:mt-2">
        Many Client Trust with me
      </p>
    </CardContent>
  </Card>
);

export default function Hero() {
  return (
    <div>
      {" "}
      <div className="main-spacing">
        <div className="flex gap-7">
          <div className="flex flex-col gap-5 max-w-[808px] w-full">
            <div className="flex items-center">
              <div className="h-0.5 w-6 sm:w-8 md:w-28.5 bg-white mr-4" />
              <p className="font-medium text-base">
                Hi, I am Lucky Yulianto, Frontend Developer
              </p>
            </div>
            <p className="font-extrabold text-4xl my-4 leading-12 md:text-[80px] md:leading-20">
              BUILDING FAST &{" "}
              <span className="text-primary-200">INTERACTIVE</span> WEB
              EXPERIENCES.
            </p>
            <p className="font-medium text-lg md:text-xl my-4 leading-8 text-neutral-400  max-w-[600px] w-full">
              Bridging creativity and functionality to deliver stunning,
              user-friendly web applications
            </p>
            <Button className="mt-5 p-6 md:mb-20">HIRE ME</Button>
          </div>
          <div className="hidden md:flex flex-col justify-end max-w-[316px] w-full">
            <TrustCard />
          </div>
        </div>
      </div>
      {/* mobile view */}
      <div className="relative w-full md:hidden -mb-30">
        <div className="absolute top-0 w-full -z-10">
          <Image
            src={Profile}
            alt="Profile"
            className="w-full h-auto object-cover"
          />
        </div>
        <Image src={Profile} alt="Profile" className="invisible" />
        <div className="relative z-10 -top-50 px-4 sm:px-15">
          <Image
            src={ArrowUp}
            alt="ArrowUp"
            className="w-26 sm:w-34.5 h-auto absolute -top-25 left-0"
          />
          <TrustCard />
        </div>
      </div>
    </div>
  );
}
