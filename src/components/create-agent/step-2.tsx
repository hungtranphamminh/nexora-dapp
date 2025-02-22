"use client";
import { useMultiStepForm } from "@/hooks/multi-step-form";
import AgentkitAgent from "@/images/agentkit-agent.svg";
import BaseAgent from "@/images/base-agent.svg";
import CustomAgent from "@/images/custom-agent.svg";
import ElizaAgent from "@/images/eliza-agent.svg";
import { useNotEnoughXetraStore } from "@/store/use-not-enoug-xetra-store";
import { useFormContext } from "react-hook-form";
import { Button } from "../ui/button";
import { CreateAgentFormContext } from "./config";
import NotEnoughXetraDialog from "./not-enough-xetra";
import ElizaForm from "./eliza-form";
import OtherAgentForm from "./other-agent-form";

const agents = [
  {
    key: "agentkit",
    name: "Agentkit",
    description:
      "The Agentkit by Coinbase simplifies bringing your AI Agents onchain.\nBuilt using LangChain.",
    icon: AgentkitAgent,
  },
  {
    key: "baseagent",
    name: "Base Agent",
    description: "A product by Coinbase to build on-chain agents.",
    icon: BaseAgent,
  },
  {
    key: "eliza",
    name: "Eliza",
    description: "Eliza is a simple, fast, and lightweight AI agent framework",
    icon: ElizaAgent,
  },
  {
    key: "customagent",
    name: "Custom Agent",
    description: "Custom image running by users.",
    icon: CustomAgent,
  },
];

const Step2 = () => {
  const form = useFormContext();
  const aiAgent = form.getValues("template");
  const agent = agents.find((agent) => agent.key === aiAgent);
  const { previousStep } = useMultiStepForm(CreateAgentFormContext);
  const open = useNotEnoughXetraStore((s) => s.open);
  const close = useNotEnoughXetraStore((s) => s.close);

  // function handleClick() {
  //   form.trigger();
  //   if (form.formState.isValid) {
  //     open();
  //   }

  //   //TODO: call real API and close after finish
  //   setTimeout(() => {
  //     close();
  //   }, 5 * 1000);
  // }

  return (
    <div className="flex flex-col gap-10 w-full">
      {aiAgent === "eliza" && <ElizaForm {...agent!} />}
      {aiAgent !== "eliza" && <OtherAgentForm {...agent!} />}

      {/* footer navigator */}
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
        <Button className="grow h-full shrink basis-0 self-stretch px-6 py-3 bg-[#1b1b1b] rounded-[999px] justify-center items-center gap-2 flex hover:cursor-pointer">
          <div className="text-white text-base font-semibold  leading-normal">
            Next
          </div>
        </Button>
      </div>
    </div>
  );
};

export default Step2;
