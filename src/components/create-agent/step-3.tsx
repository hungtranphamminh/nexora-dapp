"use client";

import { Button } from "@/components/ui/button";
import { useMultiStepForm } from "@/hooks/multi-step-form";
import { getAuthUrl } from "@/services/agent";
import { useXAccount } from "@/store/use-x-account";
import { triggerToast } from "@/utils/trigger-toast";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAccount } from "wagmi";
import { CreateAgentFormContext } from "./config";
import FormFeatures from "./form-features";
import NotEnoughXetraDialog from "./not-enough-xetra";
const Step3 = () => {
  const { address } = useAccount();
  const { goToStep, nextStep, previousStep, form } = useMultiStepForm(
    CreateAgentFormContext
  );
  const [xAuthUrl, setXAuthUrl] = useState("");
  const xUserId = useXAccount((state) => state.id);
  const xUsername = useXAccount((state) => state.username);

  useEffect(() => {
    getAuthUrl(String(address)).then((response) => {
      if (response.status === 200) {
        setXAuthUrl(response.data.url);
      }
    });
  }, []);
  return (
    <div className="flex flex-col gap-10">
      <div className="h-[130px] flex-col justify-start items-start gap-6 inline-flex">
        <div className="w-12 h-12  bg-[#fb4ba3] rounded-3xl justify-center items-center gap-2.5 inline-flex">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <g clip-path="url(#clip0_190_1816)">
              <path
                d="M22.3525 14.3973L20.9492 12.9941L18.9605 14.9828L20.3638 16.386C21.4603 17.4826 21.4603 19.2672 20.3638 20.3636C19.2674 21.46 17.4828 21.46 16.3862 20.3636L9.01678 12.9941L7.02808 14.9828L14.3975 22.3523C16.5941 24.5488 20.156 24.5488 22.3525 22.3523C24.5491 20.1558 24.5491 16.5938 22.3525 14.3973Z"
                fill="white"
              />
              <path
                d="M7.61371 20.3641C6.51709 21.4605 4.73254 21.4605 3.63611 20.3641C2.53967 19.2676 2.53967 17.4831 3.63611 16.3865L11.0056 9.01703L9.01685 7.02832L1.6474 14.3978C-0.549133 16.5943 -0.549133 20.1562 1.6474 22.3528C3.84393 24.5493 7.40588 24.5493 9.60242 22.3528L11.0056 20.9495L9.01685 18.9608L7.61371 20.3641Z"
                fill="white"
              />
              <path
                d="M16.3862 3.63611C17.4828 2.53967 19.2674 2.53967 20.3638 3.63611C21.4603 4.73254 21.4603 6.51709 20.3638 7.61371L12.9944 14.9832L14.9831 16.9719L22.3525 9.60242C24.5491 7.40588 24.5491 3.84393 22.3525 1.6474C20.156 -0.549133 16.5941 -0.549133 14.3975 1.6474L12.9944 3.05072L14.9831 5.03943L16.3862 3.63611Z"
                fill="white"
              />
              <path
                d="M3.05072 11.0056L5.03943 9.01685L3.63611 7.61371C2.53967 6.51709 2.53967 4.73254 3.63611 3.63611C4.73254 2.53967 6.51709 2.53967 7.61371 3.63611L15.2743 11.2967L17.263 9.30798L9.60242 1.6474C7.40588 -0.549133 3.84393 -0.549133 1.6474 1.6474C-0.549133 3.84393 -0.549133 7.40588 1.6474 9.60242L3.05072 11.0056Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_190_1816">
                <rect width="24" height="24" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </div>
        <div className="flex-col justify-start items-start gap-2 flex">
          <div className="text-[#1b1b1b] md:text-5xl text-4xl font-semibold font-inter">
            Intergration
          </div>
        </div>
      </div>

      <div className="w-full p-5 rounded-2xl border border-[#eaeaea] flex-col justify-start items-around gap-6 inline-flex">
        <div className="self-stretch justify-between items-center inline-flex">
          <div className="text-[#1b1b1b] md:text-xl text-lg font-semibold font-inter">
            X Intergration
          </div>
          <Button
            type="button"
            variant={"ghost"}
            className="px-6 py-2 bg-[#eaeaea] rounded-full justify-center items-center gap-2 flex"
            onClick={() => {
              if (!xUserId) {
                window.open(
                  xAuthUrl,
                  "Integrate-Twitter",
                  "width=600, height=600"
                );
              }
              return false;
            }}
          >
            {xAuthUrl || xUserId ? (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M1.91454 2.5L8.18847 10.7735L1.875 17.5H3.29602L8.82359 11.6107L13.2895 17.5H18.125L11.4979 8.76125L17.3745 2.5H15.9535L10.8631 7.92376L6.75 2.5H1.91454ZM4.00422 3.53247H6.2256L16.0351 16.4678H13.8137L4.00422 3.53247Z"
                    fill="#1B1B1B"
                  />
                </svg>
                <div className="text-center text-[#1b1b1b] text-sm font-semibold font-inter leading-tight">
                  {!!xUsername ? xUsername : "Connect"}
                </div>
              </>
            ) : (
              <Loader2 className="size-4 animate-spin" />
            )}
          </Button>
        </div>
        <div className="self-stretch justify-between items-center inline-flex">
          <div className="text-[#1b1b1b] md:text-xl text-lg font-semibold font-inter">
            Telegram Intergration
          </div>
          <Button
            onClick={() => {
              triggerToast(
                "error",
                "Telegram integration is not available yet"
              );
            }}
            type="button"
            variant={"ghost"}
            className="px-6 py-2 bg-[#eaeaea] rounded-[999px] justify-center items-center gap-2 flex"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M10 18.75C14.8325 18.75 18.75 14.8325 18.75 10C18.75 5.16751 14.8325 1.25 10 1.25C5.16751 1.25 1.25 5.16751 1.25 10C1.25 14.8325 5.16751 18.75 10 18.75ZM13.5183 5.67625C13.9659 5.47972 14.4445 5.87707 14.3666 6.38049L13.2136 13.8288C13.1435 14.2816 12.6615 14.5176 12.2868 14.2827L8.94623 12.1878C8.59808 11.9695 8.54063 11.4638 8.83007 11.1654L11.8138 8.08914C11.9206 7.97904 11.7844 7.80131 11.6594 7.88767L7.51424 10.7514C7.20783 10.9631 6.82786 11.0209 6.47697 10.9092L4.63842 10.3237C4.3055 10.2177 4.28202 9.73146 4.60301 9.59053L13.5183 5.67625Z"
                fill="#1B1B1B"
              />
            </svg>
            <div className="text-center text-[#1b1b1b] text-sm font-semibold font-inter leading-tight">
              Connect{" "}
            </div>
          </Button>
        </div>
        <div className="self-stretch justify-between items-center inline-flex">
          <div className="text-[#1b1b1b] md:text-xl text-lg font-semibold font-inter">
            Discord Intergration
          </div>
          <Button
            type="button"
            onClick={() => {
              triggerToast("error", "Discord integration is not available yet");
            }}
            variant={"ghost"}
            className="px-6 py-2 bg-[#eaeaea] rounded-[999px] justify-center items-center gap-2 flex"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M6.47975 10.4961C6.47975 11.2215 7.03672 11.8172 7.71588 11.8172C8.40696 11.8172 8.95312 11.2215 8.95201 10.4961C8.9639 9.76962 8.40696 9.17395 7.71588 9.17395C7.02482 9.17395 6.47975 9.77066 6.47975 10.4961Z"
                fill="#1B1B1B"
              />
              <path
                d="M11.0479 10.4961C11.0479 11.2215 11.6049 11.8172 12.2841 11.8172C12.9751 11.8172 13.5202 11.2215 13.5202 10.4961C13.5321 9.76962 12.9751 9.17395 12.2841 9.17395C11.593 9.17395 11.0479 9.77066 11.0479 10.4961Z"
                fill="#1B1B1B"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M1.65873 3.29754C1.25 4.0997 1.25 5.1498 1.25 7.25V12.75C1.25 14.8502 1.25 15.9003 1.65873 16.7025C2.01825 17.4081 2.59193 17.9817 3.29754 18.3413C4.0997 18.75 5.1498 18.75 7.25 18.75H12.75C14.8502 18.75 15.9003 18.75 16.7025 18.3413C17.4081 17.9817 17.9817 17.4081 18.3413 16.7025C18.75 15.9003 18.75 14.8502 18.75 12.75V7.25C18.75 5.1498 18.75 4.0997 18.3413 3.29754C17.9817 2.59193 17.4081 2.01825 16.7025 1.65873C15.9003 1.25 14.8502 1.25 12.75 1.25H7.25C5.1498 1.25 4.0997 1.25 3.29754 1.65873C2.59193 2.01825 2.01825 2.59193 1.65873 3.29754ZM11.9358 5C12.9308 5.16189 13.8825 5.44625 14.7726 5.83749C16.3288 8.02096 17.1021 10.4836 16.8166 13.324C15.6258 14.1605 14.4708 14.6679 13.3353 15C13.0541 14.6378 12.8053 14.2518 12.5901 13.847C13 13.7007 13.3937 13.5201 13.7657 13.3095C13.6684 13.241 13.5721 13.1694 13.478 13.0957C11.2426 14.0899 8.78441 14.0899 6.52193 13.0957C6.42892 13.1694 6.33267 13.241 6.23425 13.3095C6.6052 13.5191 6.99778 13.6997 7.40766 13.846C7.19244 14.2518 6.94262 14.6368 6.66252 14.999C5.52804 14.6669 4.3741 14.1594 3.18339 13.324C2.94006 10.8738 3.42672 8.38834 5.22199 5.83956C6.11205 5.44728 7.06483 5.16189 8.06089 5C8.18414 5.20756 8.33017 5.48672 8.42857 5.7088C9.46679 5.55936 10.5148 5.55936 11.5725 5.7088C11.6709 5.48672 11.8136 5.20756 11.9358 5Z"
                fill="#1B1B1B"
              />
            </svg>
            <div className="text-center text-[#1b1b1b] text-sm font-semibold font-inter leading-tight">
              Connect{" "}
            </div>
          </Button>
        </div>
      </div>

      <FormFeatures />

      <div className="h-14 justify-start items-start gap-6 inline-flex mb-10 md:mb-0">
        <div
          className="w-[180px] h-14 px-6 py-3 rounded-2xl justify-center items-center gap-2 flex hover:cursor-pointer"
          onClick={() => previousStep()}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M11.0452 11.9991L15.5002 16.4541L14.2276 17.7267L8.5 11.9991L14.2276 6.27148L15.5002 7.54408L11.0452 11.9991Z"
              fill="#FF306E"
            />
          </svg>
          <div className="text-[#ff306e] text-lg font-semibold  tracking-tight">
            Back
          </div>
        </div>
        <Button
          type="submit"
          disabled={!xUserId}
          className="grow h-full shrink basis-0 self-stretch px-6 py-3 bg-[#1b1b1b] rounded-[999px] justify-center items-center gap-2 flex hover:cursor-pointer"
        >
          <div className="text-white text-base font-semibold  leading-normal">
            Create Agent
          </div>
        </Button>

        <NotEnoughXetraDialog />
      </div>
    </div>
  );
};

export default Step3;
