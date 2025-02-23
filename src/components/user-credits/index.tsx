import Image from "next/image";

import logoIcon from "@/images/sidebar/profile.png";
import { usePopupStore } from "@/store/use-popup-store";

import { useUserStore } from "@/store/use-user-info-store";
export default function UserCredits() {
  const { userInfo } = useUserStore();

  const user = {
    name: "Jayzon",
    logo: "coin",
    credits: 3,
    creditsUsed: 1,
  };

  const { open } = usePopupStore();

  if (!userInfo) return null;

  return (
    <div className="inline-flex h-16 items-center justify-start gap-8 rounded-lg bg-white border border-[#EAEAEA] py-2 pl-2 pr-5">
      {/* user avatar */}
      <div className=" items-center gap-4 md:flex hidden">
        <div className="flex items-center justify-center gap-[5.45px] rounded-[544.91px] py-[13.09px] shrink-0">
          <Image src={logoIcon} alt="logo" width={48} className="rounded-lg" />
        </div>

        {/* user name */}
        <div className=" text-[14px] leading-5 font-semibold tracking-[-0.14px]  text-primary-black">
          {userInfo.name}
        </div>
      </div>

      {/* add button */}
      <button
        onClick={() => open("credits")}
        className="bg-[#3BF69F] flex items-center py-2 px-2 gap-1 rounded shadow-[0px_4px_7.8px_0px_rgba(59,246,159,0.40)]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M8.00007 5.3833L9.14029 7.44765H6.85986L8.00007 5.3833Z"
            fill="#303030"
          />
          <path
            d="M7.99993 9.84521L6.85971 7.78171L9.14014 7.78171L7.99993 9.84521Z"
            fill="#303030"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M3.51079 4.42318C4.37856 3.30657 5.6313 2.55342 7.02448 2.31073L7.21099 3.3814C6.08411 3.5777 5.07082 4.18689 4.36892 5.09007C3.66701 5.99324 3.32687 7.12557 3.41489 8.26603C3.50291 9.40649 4.01277 10.4732 4.84495 11.258C5.67713 12.0428 6.77189 12.4893 7.91555 12.5103C9.05921 12.5314 10.1697 12.1255 11.0302 11.3719C11.8907 10.6183 12.4395 9.57105 12.5694 8.43461C12.6994 7.29816 12.4011 6.15408 11.733 5.22567C11.0648 4.29727 10.0746 3.65118 8.95573 3.41353L9.18153 2.35045C10.5648 2.64426 11.789 3.44303 12.6151 4.59082C13.4411 5.73862 13.8098 7.15307 13.6492 8.55807C13.4885 9.96307 12.81 11.2578 11.7462 12.1895C10.8117 13.0079 9.63865 13.4946 8.40885 13.5832L8.00022 12.8116L7.5916 13.5832C6.28868 13.4894 5.05418 12.9491 4.09932 12.0487C3.07049 11.0784 2.44014 9.75963 2.33132 8.34966C2.2225 6.9397 2.64302 5.53978 3.51079 4.42318ZM11.4631 7.91215C11.4631 9.82465 9.91272 11.375 8.00022 11.375C6.08772 11.375 4.53734 9.82465 4.53734 7.91215C4.53734 7.86377 4.53833 7.81561 4.5403 7.76771H5.98888V8.94802C5.98888 10.0398 6.87394 10.9249 7.96572 10.9249C9.05751 10.9249 9.94257 10.0398 9.94257 8.94802V7.76771H11.4601C11.4621 7.81561 11.4631 7.86377 11.4631 7.91215Z"
            fill="#303030"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.4486 4.99903C11.098 5.64844 11.4629 6.52924 11.4629 7.44766H9.94232V6.58938C9.94232 5.4976 9.05725 4.61253 7.96547 4.61253C6.87369 4.61253 5.98862 5.4976 5.98862 6.58938V7.44765L4.53711 7.44765C4.53711 6.52924 4.90195 5.64844 5.55136 4.99903C6.20078 4.34961 7.08158 3.98477 7.99999 3.98477C8.91841 3.98477 9.7992 4.34961 10.4486 4.99903Z"
            fill="#303030"
          />
        </svg>
        <span className="text-xs font-medium text-[#1B1B1B]">
          {user.credits}
        </span>
      </button>
    </div>
  );
}
