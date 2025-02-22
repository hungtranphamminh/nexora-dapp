import authorProfileImage from "@/images/app-store/author.png";
import loadIcon from "@/images/my-apps/Loading.svg";
import checkIcon from "@/images/my-apps/check.svg";
import globalIcon from "@/images/my-apps/global.svg";
import { PopupType, usePopupStore } from "@/store/use-popup-store";
import { usePublishStore } from "@/store/use-publish-app-store";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AppInfo } from ".";
import moreIcon from "@/images/my-apps/more.svg";
import { useState } from "react";
import editIcon from "@/images/my-apps/edit.svg";
import deleteIcon from "@/images/my-apps/delete.svg";
import { useDeleteStore } from "@/store/use-delete-store";
import { useUpdateStore } from "@/store/use-update-dapp";

interface DAppsCardProps {
  app: AppInfo;
  owner: string;
}

interface ButtonProps {
  open: (type: PopupType) => void;
  appInfo?: AppInfo;
}

export default function DAppCard({ app, owner }: DAppsCardProps) {
  const { open } = usePopupStore();
  const router = useRouter();
  const [isOpenMore, setIsOpenMore] = useState(false);
  const { setDeleteData } = useDeleteStore();
  const { setUpdateData } = useUpdateStore();

  const handleDeleteApps = async () => {
    setIsOpenMore(false);
    setDeleteData({
      address: owner,
      id: app.id.toString(),
      title: app.title ?? "",
    });
    open("deleteDapp");
  };

  const handleUpdateApps = async () => {
    setIsOpenMore(false);
    setUpdateData({
      id: app.id.toString(),
      title: app.title ?? "",
      description: app.description ?? "",
      categories: app.categories ?? [],
      imgUrl: app.logo ?? "",
      isUpdate: false,
    });
    open("updateDapp");
  };

  return (
    <div className="px-4 py-6 rounded-2xl bg-[#FFF] md:max-w-[260px] w-full relative">
      {/* more actions */}
      <div className="absolute top-4 right-4">
        <div className="relative">
          <button onClick={() => setIsOpenMore(!isOpenMore)}>
            <Image src={moreIcon} alt="More" className="relative" />
          </button>

          {isOpenMore && (
            <div
              className="absolute bottom-[-10px] translate-y-full right-0 border border-[#EAEAEA] bg-[rgba(255,255,255,0.24)]
          shadow-[0px_10px_10px_0px_rgba(0,0,0,0.10)] backdrop-blur-[20px] rounded-lg w-[160px]
            text-[14px] leading-5 font-medium tracking-[-0.14px]
          "
            >
              <button
                onClick={handleUpdateApps}
                className="border-b hover:bg-slate-100 transition-all duration-200 ease-in-out border-[#F5F5F7] flex items-center justify-start p-3 gap-2 w-full rounded-tr-lg"
              >
                <Image src={editIcon} alt="Edit" />
                <div>Edit</div>
              </button>
              <button
                onClick={handleDeleteApps}
                className="text-[#FB3748] hover:bg-slate-100 transition-all duration-200 ease-in-out flex items-center justify-start p-3 gap-2 w-full rounded-tr-lg"
              >
                <Image src={deleteIcon} alt="Edit" />
                <div>Delete</div>
              </button>
            </div>
          )}
        </div>
      </div>

      <Image
        src={
          app.logo
            ? `https://love-ai-be-production.up.railway.app/api/file-upload/${app.logo}`
            : authorProfileImage
        }
        alt={app.title ?? "App Logo"}
        width={40}
        height={40}
        className="rounded-full"
      />
      {/* app title */}
      <div className="mt-4 text-[16px] h-[48px] leading-6 font-semibold tracking-[-0.16px] text-primary-black line-clamp-2">
        {app.title ?? "No title"}
      </div>
      {/* app description */}
      <div
        className="md:w-[228px] md:h-[48px]
        line-clamp-3
      mt-1.5 text-[#666] text-[12px] leading-[16px] tracking-[-0.2px]"
      >
        {app.description ?? "No description"}
      </div>
      {/* button */}
      <div className="mt-10 w-full text-[14px] leading-5 font-semibold tracking-[-0.14px]">
        <button
          onClick={() => router.push(`?type=app&appId=${app.id}`)}
          className="border mb-4 border-[rgba(255,48,110,0.50)] rounded-full w-full py-[6px] flex items-center justify-center gap-2  hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="16"
            viewBox="0 0 17 16"
            fill="none"
          >
            <path
              d="M6.5 10L10.5 6M10.5 6H7.5M10.5 6V9"
              stroke="#FF306E"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M1.83301 8.00001C1.83301 4.85731 1.83301 3.28597 2.80932 2.30965C3.78563 1.33334 5.35698 1.33334 8.49967 1.33334C11.6424 1.33334 13.2137 1.33334 14.19 2.30965C15.1663 3.28597 15.1663 4.85731 15.1663 8.00001C15.1663 11.1427 15.1663 12.7141 14.19 13.6904C13.2137 14.6667 11.6424 14.6667 8.49967 14.6667C5.35698 14.6667 3.78563 14.6667 2.80932 13.6904C1.83301 12.7141 1.83301 11.1427 1.83301 8.00001Z"
              stroke="#FF306E"
            />
          </svg>
          <span className="text-sm font-semibold text-[#FF306E]">
            View dApp
          </span>
        </button>
        {app.status === "draft" && <PublishButton open={open} appInfo={app} />}
        {app.status === "review" && <ReviewButton open={open} />}
        {app.status === "published" && <PublishedButton open={open} />}
      </div>
    </div>
  );
}

const PublishButton = ({ open, appInfo }: ButtonProps) => {
  const { setPublishData } = usePublishStore();
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        setPublishData({
          id: appInfo?.id.toString() ?? "",
          title: appInfo?.title ?? "",
          description: appInfo?.description ?? "",
          categories: [""],
          imgUrl: "",
          isPublished: false,
        });
        open("publish");
      }}
      className={`
        hover:scale-105 transition-all duration-300 ease-in-out
        bg-[linear-gradient(130deg,#8EC9FF_9%,#FF306E_56%,#F1D789_95%)] p-[2px] w-full rounded-full `}
    >
      <div className="flex items-center justify-center rounded-full px-8 py-1.5 bg-[#1B1B1B] text-white gap-2">
        <Image src={globalIcon} alt="Publish" width={16} height={16} />
        <span>Publish</span>
      </div>
    </button>
  );
};

const ReviewButton = ({ open }: ButtonProps) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
      }}
      className={`
        hover:scale-105 transition-all duration-300 ease-in-out
    bg-[#F6B51E] p-[2px] w-full rounded-full `}
    >
      <div className="flex items-center justify-center rounded-full px-8 py-1.5 bg-[#FFFAEB] text-[#F6B51E] gap-2">
        <Image
          src={loadIcon}
          alt="Publish"
          width={16}
          height={16}
          className="animate-spin "
        />
        <span>In review</span>
      </div>
    </button>
  );
};

const PublishedButton = ({ open }: ButtonProps) => {
  return (
    <button
      className={`
        hover:scale-105 transition-all duration-300 ease-in-out
    bg-[#1FC16B] p-[2px] w-full rounded-full `}
    >
      <div className="flex items-center justify-center rounded-full px-8 py-1.5 bg-[#E6F7F0] text-[#1FC16B] gap-2">
        <Image src={checkIcon} alt="Publish" width={16} height={16} />
        <span>Published</span>
      </div>
    </button>
  );
};
