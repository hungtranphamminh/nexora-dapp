"use client";

import { useMultiStepForm } from "@/hooks/multi-step-form";
import createAgentIcon from "@/images/create.svg";
import Image from "next/image";
import MultiStepForm from "../ui/multi-step-form";
import UserCredits from "../user-credits";
import { CreateAgentFormContext, CreateAgentProvider } from "./config";
import Nav from "./nav";

export default function CreateAgent() {
  return (
    <div className="w-full items-center flex flex-col px-4 md:px-10 pb-6 space-y-8">
      <div className="h-16 justify-between w-full items-center md:inline-flex hidden">
        <div className="justify-start items-center gap-2 flex">
          <Image src={createAgentIcon} alt="create" width={60} height={60} />
          <div className="text-[#1B1B1B] md:text-[32px] text-2xl pb-2 font-semibold">
            Create Agent
          </div>
        </div>
        <UserCredits />
      </div>
      <CreateAgentProvider>
        <div className="md:w-[720px]">
          <Form />
        </div>
      </CreateAgentProvider>
    </div>
  );
}

function Form() {
  const { CurrentForm } = useMultiStepForm(CreateAgentFormContext);

  return (
    <MultiStepForm context={CreateAgentFormContext}>
      <div className="space-y-6">
        <Nav context={CreateAgentFormContext} />

        <div
          className="w-full 
        md:p-10 p-4
        bg-white rounded-[32px] border border-white/5 flex-col justify-start items-start gap-6 inline-flex"
        >
          <CurrentForm />
        </div>
      </div>
    </MultiStepForm>
  );
}
