import myAppsIcon from "@/images/my-apps/my-apps.svg";
import noAppImage from "@/images/my-apps/no-app.png";
import plusIcon from "@/images/my-apps/plus.svg";
import { deleteDappById, getMyDapps } from "@/services/dapp";
import { usePublishStore } from "@/store/use-publish-app-store";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";
import UserCredits from "../user-credits";
import DAppCard from "./app-cards";

import { extractAppInfo } from "@/lib/utils";
import { useDeleteStore } from "@/store/use-delete-store";
import { useUpdateStore } from "@/store/use-update-dapp";
import { triggerToast } from "@/utils/trigger-toast";

export interface AppInfo {
  id: number;
  title?: string;
  description?: string;
  logo?: string;
  status: "draft" | "review" | "published";
  categories: string[];
}

export default function MyDApps() {
  const { title, reset } = usePublishStore();

  const { reset: resetUpdate, isUpdate } = useUpdateStore();

  const { isSuccess: confirmDelete, id } = useDeleteStore();

  const { address, isConnected, isDisconnected } = useAccount();

  const router = useRouter();

  const fetchMyDapps = async () => {
    const data = await getMyDapps({ address: address ?? "0x1" });

    const processedAppsData = extractAppInfo(data.data);

    return processedAppsData;
  };

  useEffect(() => {
    if (title === "" && address) {
      refetchMyApps();
    }
  }, [title]);

  useEffect(() => {
    if (isUpdate) {
      resetUpdate();
      refetchMyApps();
    }
  }, [isUpdate]);

  const handleDeleteApps = async () => {
    try {
      await deleteDappById(id, address ?? "0x1123");
      triggerToast("success", "Dapp deleted successfully");
      refetchMyApps();
    } catch (err) {
      console.log(err);
      triggerToast("error", "Failed to delete dapp");
    }
    reset();
  };

  useEffect(() => {
    if (confirmDelete) {
      handleDeleteApps();
    }
  }, [confirmDelete]);

  const {
    data,
    isLoading,
    isError,
    isSuccess,
    refetch: refetchMyApps,
  } = useQuery({
    queryKey: ["my-apps", "all"],
    queryFn: fetchMyDapps,
    placeholderData: keepPreviousData,
    gcTime: 1000 * 30, // 30 seconds
    enabled: !!address,
  });

  return (
    <div
      className="w-full flex flex-col pb-20 md:pb-0 animate-slide-in-right h-[calc(100vh-50px)] overflow-y-auto
    "
    >
      <div className="md:flex justify-between md:px-10 px-4">
        {/* header */}
        <h1
          className="flex items-center justify-start gap-2 font-semibold text-[32px] leading-normal tracking-[-0.8px] text-[#1b1b1b]
         h-16
      "
        >
          <Image src={myAppsIcon} alt="Explore" width={60} height={60} />
          <span className="pb-2">My AI DApp</span>
        </h1>

        {/* user credits */}
        <UserCredits />
      </div>

      <div
        className="flex flex-wrap gap-4 w-full mt-8
      md:px-10 px-4 "
      >
        {isConnected &&
          isSuccess &&
          data !== null &&
          typeof data === "object" &&
          data?.length > 0 &&
          data?.map((app) => (
            <DAppCard app={app} key={app.id} owner={address ?? "0x123"} />
          ))}
      </div>

      {/* no dapp created */}
      {(data === null || data?.length === 0 || isDisconnected) && (
        <div
          className="w-full  
      h-[calc(100vh-64px-32px-48px)] mt-8 
        flex flex-col items-center justify-center
      "
        >
          {/* image */}
          <div
            className="relative
          w-[177.5px] h-[175.5px] mb-8
          "
          >
            <Image
              src={noAppImage}
              alt="No App"
              fill
              style={{
                objectFit: "contain",
              }}
            />
          </div>

          <p className="text-[16px] leading-[24px] tracking-[-0.16px] text-primary-black font-semibold mb-5">
            {isDisconnected
              ? "You haven't logged in!"
              : "You haven’t created any dapps!"}
          </p>

          {/* TODO: link to create page */}
          {/* create button */}
          {!isDisconnected && (
            <button
              onClick={() => router.push("?type=create")}
              className="hover:scale-105 transition-all duration-300 ease-in-out
          rounded-lg p-1 bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)] bg-opacity-20 shadow-[0px_6px_16px_0px_rgba(6,132,249,0.40),0px_0.75px_0px_0px_rgba(255,255,255,0.20)_inset]"
            >
              <div
                className="flex items-center justify-center gap-2 px-10 py-3 rounded-full
            text-white
          "
              >
                <Image src={plusIcon} alt="Create" width={16} height={16} />
                <span className="text-[16px] leading-none font-semibold font-neueHass">
                  Create
                </span>
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
