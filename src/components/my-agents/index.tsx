import myAppsIcon from "@/images/my-apps/my-apps.svg";
import noAppImage from "@/images/my-apps/no-app.png";
import plusIcon from "@/images/my-apps/plus.svg";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import UserCredits from "../user-credits";

import { getMyAgents } from "@/services/agent";
import { usePublishStore } from "@/store/use-publish-app-store";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";
import AgentCard from "./agent-card";

type ClientType = "TWITTER";
type ModelProvider = "grok";

interface Voice {
  model: string;
}

interface Settings {
  model: string;
  voice: Voice;
}

interface Style {
  all: string[];
  post: string[];
  chat: string[];
}

interface Character {
  id: string;
  name: string;
  modelProvider: ModelProvider;
  clients: ClientType[];
  settings: Settings;
  bio: string[];
  lore: string[];
  knowledge: string[];
  messageExamples: (null | any)[]; // You might want to define a specific type for messageExamples
  postExamples: string[];
  topics: string[];
  adjectives: string[];
  style: Style;
}

export interface AgentData {
  id: number;
  created_at: string;
  updated_at: string;
  creator: string;
  userId: string;
  character: Character;
  pid: number;
}

export default function MyAgents() {
  const { title } = usePublishStore();

  const { address, isConnected, isConnecting, isReconnecting, isDisconnected } =
    useAccount();

  const router = useRouter();

  const fetchMyAgent = async () => {
    const data = await getMyAgents(address ?? "0x1");
    return data;
  };

  useEffect(() => {
    if (title === "" && address) {
      refetchMyApps();
    }
  }, [title]);

  const {
    data,
    isLoading,
    isError,
    isSuccess,
    refetch: refetchMyApps,
  } = useQuery({
    queryKey: ["my-agents", "all"],
    queryFn: fetchMyAgent,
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
          <span className="pb-2">My Agent</span>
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
          data?.data.length > 0 &&
          data?.data.map((agent: AgentData) => <AgentCard key={agent.id} agentData={agent} />)}
      </div>

      {/* no dapp created */}
      {(data === null || data?.data.length === 0 || isDisconnected) && (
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
              : "You haven’t created any agents!"}
          </p>

          {/* TODO: link to create page */}
          {/* create button */}
          {!isDisconnected && (
            <button
              onClick={() => router.push("?type=create-agent")}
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
                  Start now
                </span>
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
