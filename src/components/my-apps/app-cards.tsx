import loadIcon from "@/images/my-apps/Loading.svg";
import ai from "@/images/my-apps/ai.png";
import checkIcon from "@/images/my-apps/check.svg";
import deleteIcon from "@/images/my-apps/delete.svg";
import editIcon from "@/images/my-apps/edit.svg";
import moreIcon from "@/images/my-apps/more.svg";
import { useDeleteStore } from "@/store/use-delete-store";
import { PopupType, usePopupStore } from "@/store/use-popup-store";
import { usePublishStore } from "@/store/use-publish-app-store";
import { useUpdateStore } from "@/store/use-update-dapp";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppInfo } from ".";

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
    <div className="px-4 py-6 rounded-3xl bg-[#FFF] md:max-w-[352px] w-full relative  transition-all cursor-pointer hover:shadow-[0px_24px_48px_-12px_rgba(16,24,40,0.18)]">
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

      {/* <Image
        src={
          app.logo
            ? `https://love-ai-be-production.up.railway.app/api/file-upload/${app.logo}`
            : authorProfileImage
        }
        alt={app.title ?? "App Logo"}
        width={40}
        height={40}
        className="rounded-full"
      /> */}
      {/* app title */}
      <div className="space-y-4">
        {app.status === "review" && <ReviewButton open={open} />}
        {app.status === "published" && <PublishedButton open={open} />}
        {app.status === "draft" && <DraftButton open={open} />}
        <div className="mt-4 text-xl leading-6 font-semibold tracking-[-0.16px] text-[#1B1B1B] line-clamp-1">
          {app.title ?? "No title"}
        </div>
        <div className="flex items-center gap-2 overflow-auto">
          {app.categories.slice(0, 3)?.map((category, index) => (
            <span className="py-1 px-2 bg-[rgba(6,132,249,0.16)] rounded text-xs text-[#0684F9] truncate" key={index}>
              {category}
            </span>
          ))}
        </div>
        <div className="h-[180px] rounded-3xl shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] relative overflow-hidden">
          <Image src={ai} alt="AI" layout="fill" objectFit="cover" />
        </div>

        <div
          className="md:w-[228px] lg:w-full
        line-clamp-3
      mt-1.5 text-[#666666] text-xs tracking-[-0.2px]"
        >
          {app.description ?? "No description"}
        </div>
      </div>
      {/* app description */}
      {/* button */}
      <div className="flex items-center justify-between mt-4 gap-2">
        <button
          onClick={() => router.push(`?type=app&appId=${app.id}`)}
          className="rounded-xl bg-[#F5F5F7] w-full py-[12px] flex items-center justify-center gap-2  hover:scale-105 transition-all duration-300 ease-in-out"
        >
          <span className="text-sm font-semibold text-[#1B1B1B]">
            View
          </span>
        </button>
        {/* {app.status === "review" && <ReviewButton open={open} />}
          {app.status === "published" && <PublishedButton open={open} />} */}
        {app.status === "draft" && <PublishButton open={open} appInfo={app} />}
      </div>
    </div>
  );
}

const DraftButton = ({ open, appInfo }: ButtonProps) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
      }}
      className={`
         hover:scale-105 transition-all duration-300 ease-in-out
        shadow-[0px_6px_11.4px_0px_rgba(16,24,40,0.18)]
    bg-[linear-gradient(180deg,#0684F9_-7.89%,#FFF_109.21%)] border border-white w-full rounded-full max-w-[120px]  py-2 px-4`}
    >
      <div className="flex items-center justify-center rounded-full text-sm text-white gap-2">
        <span>Draft</span>
      </div>
    </button>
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
        bg-[#1B1B1B] w-full rounded-xl py-3`}
    >
      <div className="flex items-center justify-center rounded-full text-sm text-white gap-2">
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
        shadow-[0px_6px_11.4px_0px_rgba(206,154,42,0.20)]
    bg-[linear-gradient(180deg,#FEFFFA_-7.89%,#FFF2D3_109.21%)] border border-white w-full rounded-full max-w-[120px]  py-2 px-4`}
    >
      <div className="flex items-center justify-center rounded-full text-[#F6B51E] gap-2">
        <Image
          src={loadIcon}
          alt="Publish"
          width={16}
          height={16}
          className="animate-spin "
        />
        <span className="text-sm font-semibold">In review</span>
      </div>
    </button>
  );
};

const PublishedButton = ({ open }: ButtonProps) => {
  return (
    <button
      className={`
        hover:scale-105 transition-all duration-300 ease-in-out
        shadow-[0px_6px_11.4px_0px_rgba(84,210,134,0.29)]
    bg-[linear-gradient(180deg,#FAFEFF_-7.89%,#CEFFE5_109.21%)] border border-white w-full rounded-full max-w-[120px]  py-2 px-4`}
    >
      <div className="flex items-center justify-center rounded-full text-[#00E26A] gap-2">
        <Image src={checkIcon} alt="Publish" width={16} height={16} />
        <span className="text-sm font-semibold">Published</span>
      </div>
    </button>
  );
};
