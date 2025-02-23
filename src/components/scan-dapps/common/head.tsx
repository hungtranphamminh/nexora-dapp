import React from "react";
import arrowLeft from "@/images/arrow-left.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";
import UserCredits from "@/components/user-credits";

interface IHead {
  icon: string;
  title: string;
}
const HeadComponent = ({ icon, title }: IHead) => {
  const router = useRouter();
  return (
    <div className="flex px-4 md:px-10 top-0 tems-center w-full">
      <div className="w-full flex items-center justify-between bg-white px-4 py-3 rounded-lg">
        <div className=" flex items-center gap-3 justify-start">
          <Image
            src={arrowLeft}
            alt="arrow left"
            width={24}
            className="hover:cursor-pointer"
            onClick={() => router.push("?type=store")}
          />
          <div className="text-[#1B1B1B] md:text-2xl text-sm font-semibold">
            {title}
          </div>
        </div>

        <UserCredits />
      </div>
    </div>
  );
};

export default HeadComponent;
