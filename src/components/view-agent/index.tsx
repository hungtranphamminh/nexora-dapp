import { default as myAppsIcon } from "@/images/my-apps/my-apps.svg";
import { default as icon } from "@/images/stake/token.svg";
import { getAgentById } from "@/services/agent";
import { shortAddress } from "@/utils/address";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { AgentData } from "../my-agents";
import { formatDate } from "../my-agents/agent-card";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "../ui/form";
import { Textarea } from "../ui/textarea";
import UserCredits from "../user-credits";

interface FormValues {
  aiAgentName: string;
  aiAgentBio: string;
  aiAgentLore: string;
  aiAgentTopics: string;
  aiAgentGeneralStyle: string;
  aiAgentChatStyle: string;
  aiAgentPostStyle: string;
  aiAgentPostExamples: string;
  aiAgentMessageExamples: {
    userAsk: string;
    agentResponse: string;
  }[];
  aiAgentAdjectives: string[];
  // Add other form fields as needed
}

export const ViewAgent = () => {
  const methods = useForm<FormValues>({
    defaultValues: {
      aiAgentBio: "",
      aiAgentLore: "",
      aiAgentTopics: "",
      aiAgentGeneralStyle: "",
      aiAgentChatStyle: "",
      aiAgentPostStyle: "",
      aiAgentPostExamples: "",
      aiAgentMessageExamples: [
        { userAsk: "", agentResponse: "" }
      ],
      aiAgentAdjectives: []
    }
  });

  const name = "Andrew Tate";
  const [agent, setAgent] = useState<AgentData | null>(null);
  const router = useRouter();
  const agentId = useSearchParams().get("id");
  const onSubmit = (data: FormValues) => {
    console.log(data);
    // Handle form submission
  };

  useEffect(() => {
    const fetchAgent = async () => {
      const response = await getAgentById(String(agentId));
      if (response.data) {
        setAgent(response.data);
      }
    };
    fetchAgent();
  }, [agentId]);

  useEffect(() => {
    if (agent) {
      methods.reset({
        aiAgentBio: (agent.character.bio || []).join("\n"),
        aiAgentLore: (agent.character.lore || []).join("\n"),
        aiAgentTopics: (agent.character.topics || []).join("\n"),
        aiAgentGeneralStyle: agent.character.style.all.join("\n"),
        aiAgentChatStyle: (agent.character.style.chat || []).join("\n"),
        aiAgentPostStyle: (agent.character.style.post || []).join("\n"),
        aiAgentPostExamples: (agent.character.postExamples || []).join("\n"),
        aiAgentMessageExamples: agent.character.messageExamples || [{ userAsk: "", agentResponse: "" }],
        aiAgentAdjectives: agent.character.adjectives || []
      });
    }
  }, [agent]);

  if (!agentId) {
    return <div>wrong id</div>;
  }

  return (
    <FormProvider {...methods} >
      <form onSubmit={methods.handleSubmit(onSubmit)} className="mx-auto w-full flex flex-col gap-6 justify-center">
        <div className="md:flex justify-between md:px-10 px-4">
          {/* header */}
          <h1
            className="flex items-center justify-start gap-2 font-semibold text-[32px] leading-normal tracking-[-0.8px] text-[#1b1b1b]
         h-16
      "
          >
            <Image src={myAppsIcon} alt="Explore" width={60} height={60} />
            <span className="pb-2">View Agent</span>
          </h1>

          {/* user credits */}
          <UserCredits />
        </div>
        <div className="w-full flex justify-center">
          <div className="flex flex-col gap-10 bg-[#FFF] p-10 rounded-[32px] w-full max-w-[750px]">
            {/* Header Section */}
            <div className="flex-col justify-start items-start gap-6 inline-flex">
              <Image src={icon} alt={name} width={48} height={48} />
              <div className="flex-col justify-start items-start gap-2 flex">
                <div className="text-[#1b1b1b] text-5xl font-semibold font-inter">
                  {agent?.character?.name}
                </div>
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <g clipPath="url(#clip0_16074_3576)">
                      <path d="M13.7506 10.8335C14.2109 10.8335 14.584 10.4604 14.584 10.0002C14.584 9.53992 14.2109 9.16683 13.7506 9.16683H10.834V4.5835C10.834 4.12326 10.4609 3.75016 10.0007 3.75016C9.54041 3.75016 9.16732 4.12326 9.16732 4.5835V10.0002C9.16732 10.4604 9.54041 10.8335 10.0007 10.8335H13.7506Z" fill="#AEAEAE" />
                      <path fillRule="evenodd" clipRule="evenodd" d="M10.0007 0.833496C4.93804 0.833496 0.833984 4.93755 0.833984 10.0002C0.833984 15.0628 4.93804 19.1668 10.0007 19.1668C15.0633 19.1668 19.1673 15.0628 19.1673 10.0002C19.1673 4.93755 15.0633 0.833496 10.0007 0.833496ZM2.50065 10.0002C2.50065 5.85803 5.85851 2.50016 10.0007 2.50016C14.1428 2.50016 17.5006 5.85803 17.5006 10.0002C17.5006 14.1423 14.1428 17.5002 10.0007 17.5002C5.85851 17.5002 2.50065 14.1423 2.50065 10.0002Z" fill="#AEAEAE" />
                    </g>
                    <defs>
                      <clipPath id="clip0_16074_3576">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-base text-[#1B1B1B] font-medium">{formatDate(agent?.created_at ?? '')}</span>
                </div>
                <p className="text-[#666666] text-base">Create by <span className="text-[#0684F9] font-semibold">{shortAddress(agent?.creator ?? "0x0000000000")}</span></p>
                <div className="border border-[#1FC16B] w-fit px-4 py-1 rounded-full bg-[#E0FAEC] flex gap-1 items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M10.3606 11.0269C10.2295 11.0264 10.1014 10.9874 9.99239 10.9146C9.88337 10.8417 9.79824 10.7384 9.74765 10.6174C9.69706 10.4965 9.68326 10.3633 9.70797 10.2345C9.73269 10.1058 9.79482 9.98715 9.8866 9.89352C10.3866 9.39105 10.6673 8.71104 10.6673 8.00218C10.6673 7.29333 10.3866 6.61332 9.8866 6.11085C9.76568 5.98447 9.69927 5.81562 9.7017 5.64073C9.70412 5.46583 9.77519 5.29889 9.89957 5.17591C10.0239 5.05293 10.1917 4.98376 10.3666 4.98331C10.5415 4.98286 10.7096 5.05118 10.8346 5.17352C11.5815 5.92549 12.0006 6.94233 12.0006 8.00218C12.0006 9.06204 11.5815 10.0789 10.8346 10.8309C10.7724 10.8932 10.6986 10.9426 10.6172 10.9763C10.5358 11.0099 10.4486 11.0271 10.3606 11.0269ZM6.10926 10.8342C6.23495 10.7099 6.30613 10.5407 6.30713 10.364C6.30813 10.1872 6.23887 10.0172 6.1146 9.89152C5.61459 9.38905 5.3339 8.70904 5.3339 8.00019C5.3339 7.29133 5.61459 6.61132 6.1146 6.10885C6.17782 6.04697 6.2281 5.97313 6.2625 5.89162C6.2969 5.81011 6.31474 5.72257 6.31496 5.6341C6.31519 5.54563 6.29781 5.458 6.26382 5.37632C6.22984 5.29464 6.17994 5.22053 6.11703 5.15833C6.05412 5.09613 5.97946 5.04707 5.89739 5.01401C5.81533 4.98096 5.72751 4.96457 5.63905 4.96579C5.55059 4.96702 5.46326 4.98584 5.38214 5.02116C5.30103 5.05648 5.22776 5.10759 5.1666 5.17152C4.41972 5.92349 4.00055 6.94033 4.00055 8.00019C4.00055 9.06004 4.41972 10.0769 5.1666 10.8289C5.29091 10.9545 5.46005 11.0257 5.63683 11.0267C5.8136 11.0277 5.98354 10.9585 6.10926 10.8342ZM12.9553 12.4475C14.0572 11.2283 14.6672 9.64352 14.6672 8.00019C14.6672 6.35685 14.0572 4.77203 12.9553 3.55285C12.8366 3.42175 12.6708 3.34314 12.4942 3.33433C12.3176 3.32551 12.1447 3.38721 12.0136 3.50585C11.8825 3.62449 11.8039 3.79035 11.7951 3.96695C11.7863 4.14355 11.848 4.31641 11.9666 4.44752C12.8466 5.42153 13.3338 6.6875 13.3338 8.00019C13.3338 9.31287 12.8466 10.5788 11.9666 11.5529C11.848 11.684 11.7863 11.8568 11.7951 12.0334C11.8039 12.21 11.8825 12.3759 12.0136 12.4945C12.1447 12.6132 12.3176 12.6749 12.4942 12.666C12.6708 12.6572 12.8366 12.5786 12.9553 12.4475ZM3.98726 12.4942C4.11832 12.3756 4.19693 12.2098 4.2058 12.0333C4.21468 11.8568 4.1531 11.684 4.0346 11.5529C3.15457 10.5788 2.66737 9.31287 2.66737 8.00019C2.66737 6.6875 3.15457 5.42153 4.0346 4.44752C4.09334 4.3826 4.13872 4.30675 4.16816 4.22429C4.19759 4.14184 4.21049 4.05439 4.20612 3.96695C4.20176 3.87951 4.18021 3.79378 4.14272 3.71467C4.10522 3.63555 4.05251 3.5646 3.9876 3.50585C3.92268 3.44711 3.84683 3.40172 3.76437 3.37229C3.68192 3.34286 3.59447 3.32996 3.50703 3.33433C3.33043 3.34314 3.16457 3.42175 3.04593 3.55285C1.94404 4.77203 1.33398 6.35685 1.33398 8.00019C1.33398 9.64352 1.94404 11.2283 3.04593 12.4475C3.1646 12.5785 3.33042 12.657 3.50694 12.6657C3.68345 12.6745 3.85622 12.6128 3.98726 12.4942ZM8.0006 7.00018C7.80282 7.00018 7.60948 7.05883 7.44503 7.16872C7.28058 7.2786 7.15241 7.43478 7.07672 7.6175C7.00103 7.80023 6.98123 8.00129 7.01981 8.19528C7.0584 8.38926 7.15364 8.56744 7.29349 8.70729C7.43334 8.84714 7.61153 8.94238 7.80551 8.98097C7.99949 9.01956 8.20055 8.99975 8.38328 8.92406C8.56601 8.84838 8.72219 8.7202 8.83207 8.55575C8.94195 8.39131 9.0006 8.19797 9.0006 8.00019C9.0006 7.73497 8.89524 7.48061 8.7077 7.29308C8.52017 7.10554 8.26581 7.00018 8.0006 7.00018Z" fill="#1FC16B" />
                  </svg>
                  <span className="text-[#1FC16B] text-sm font-semibold">Running</span>
                </div>
              </div>
            </div>

            {/* Character Details Section */}
            <div className="flex flex-col gap-6">
              <div className="h-8 flex-col justify-start items-start gap-2 inline-flex">
                <div className="justify-start items-start gap-2 inline-flex">
                  <div className="w-6 h-6 relative overflow-hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M8.81931 0.1875C7.6016 6.80199 6.61444 7.7891 0 9.00681C6.61449 10.2245 7.6016 11.2116 8.81931 17.8261C10.037 11.2116 11.0241 10.2245 17.6386 9.00681C11.0241 7.7891 10.037 6.80199 8.81931 0.1875Z"
                        fill="#F6B51E"
                      />
                      <path
                        d="M18.3914 12.5957C17.6171 16.8023 16.9892 17.4301 12.7827 18.2044C16.9892 18.9788 17.6171 19.6067 18.3914 23.8132C19.1658 19.6067 19.7937 18.9788 24.0001 18.2044C19.7936 17.4301 19.1658 16.8023 18.3914 12.5957Z"
                        fill="#F6B51E"
                      />
                    </svg>
                  </div>
                  <div className="text-[#1b1b1b] text-lg font-semibold font-inter">
                    Character details
                  </div>
                </div>
                <div className="self-stretch h-[0px] rotate-180 border border-[#eaeaea]"></div>
              </div>

              <FormField
                control={methods.control}
                name="aiAgentBio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bio</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[194px] pr-1 text-sm leading-tight disabled:opacity-100"
                        placeholder={`Write a brief biography of the character`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={methods.control}
                name="aiAgentLore"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lore</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[194px] pr-1 text-sm leading-tight disabled:opacity-100"
                        placeholder={`Provide detailed background information about the character`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={methods.control}
                name="aiAgentTopics"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Topics</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[122px] text-sm leading-tight disabled:opacity-100"
                        placeholder={`Enumerate the subjects the character is well-versed in or passionate about. Write one complete sentence per line.`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Style Section */}
            <div className="flex flex-col gap-6">
              <div className="h-8 flex-col justify-start items-start gap-2 inline-flex">
                <div className="justify-start items-start gap-2 inline-flex">
                  <div className="w-6 h-6 relative overflow-hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M8.81931 0.1875C7.6016 6.80199 6.61444 7.7891 0 9.00681C6.61449 10.2245 7.6016 11.2116 8.81931 17.8261C10.037 11.2116 11.0241 10.2245 17.6386 9.00681C11.0241 7.7891 10.037 6.80199 8.81931 0.1875Z"
                        fill="#FF306E"
                      />
                      <path
                        d="M18.3914 12.5957C17.6171 16.8023 16.9892 17.4301 12.7827 18.2044C16.9892 18.9788 17.6171 19.6067 18.3914 23.8132C19.1658 19.6067 19.7937 18.9788 24.0001 18.2044C19.7936 17.4301 19.1658 16.8023 18.3914 12.5957Z"
                        fill="#FF306E"
                      />
                    </svg>
                  </div>
                  <div className="text-[#1b1b1b] text-lg font-semibold font-inter">
                    Style
                  </div>
                </div>
                <div className="self-stretch h-[0px] rotate-180 border border-[#eaeaea]"></div>
              </div>

              <FormField
                control={methods.control}
                name="aiAgentGeneralStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>General Style</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[122px] disabled:opacity-100"
                        placeholder={`Outline the character's overall communication style. Mention speech patterns, mannerisms and common expressions. Write one complete sentence per line.`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={methods.control}
                name="aiAgentChatStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Chat Style</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[122px] disabled:opacity-100"
                        placeholder={`Explain the character's conversational behavior. Include typical responses and chat-specific quirks. Write one complete sentence per line.`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={methods.control}
                name="aiAgentPostStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Post Style</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[122px] disabled:opacity-100"
                        placeholder={`Detail the character's approach to writing posts or longer content. Include their formatting preferences and overall writing style. Write one complete sentence per line.`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Examples Section */}
            <div className="flex flex-col gap-6">
              <div className="h-8 flex-col justify-start items-start gap-2 inline-flex">
                <div className="justify-start items-start gap-2 inline-flex">
                  <div className="w-6 h-6 relative overflow-hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M8.81931 0.1875C7.6016 6.80199 6.61444 7.7891 0 9.00681C6.61449 10.2245 7.6016 11.2116 8.81931 17.8261C10.037 11.2116 11.0241 10.2245 17.6386 9.00681C11.0241 7.7891 10.037 6.80199 8.81931 0.1875Z"
                        fill="#FF8447"
                      />
                      <path
                        d="M18.3914 12.5957C17.6171 16.8023 16.9892 17.4301 12.7827 18.2044C16.9892 18.9788 17.6171 19.6067 18.3914 23.8132C19.1658 19.6067 19.7937 18.9788 24.0001 18.2044C19.7936 17.4301 19.1658 16.8023 18.3914 12.5957Z"
                        fill="#FF8447"
                      />
                    </svg>
                  </div>
                  <div className="text-[#1b1b1b] text-lg font-semibold font-inter">
                    Examples
                  </div>
                </div>
                <div className="self-stretch h-[0px] rotate-180 border border-[#eaeaea]"></div>
              </div>

              <FormField
                control={methods.control}
                name="aiAgentPostExamples"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Post Examples</FormLabel>
                    <FormControl>
                      <Textarea
                        disabled
                        className="h-[122px] disabled:opacity-100"
                        placeholder={`Provide sample posts showcasing the character's writing style. Include various types of content they might produce. Write each post on a new line.`}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {methods.watch('aiAgentMessageExamples')?.map((_, index) => (
                <FormItem key={index} className="h-[172px] w-full justify-start items-start gap-2 flex space-y-0">
                  <Controller
                    name={`aiAgentMessageExamples.${index}.userAsk`}
                    control={methods.control}
                    render={({ field }) => (
                      <FormControl>
                        <div className="grow shrink basis-0 self-stretch flex-col justify-start items-start gap-2 inline-flex">
                          <Textarea
                            disabled
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            placeholder="Write an example user message..."
                            className="self-stretch grow shrink basis-0 p-4 bg-white rounded-xl shadow-[0px_1px_3px_-1px_rgba(103,111,128,0.06)] border border-[#eaeaea] justify-start items-start gap-2 inline-flex disabled:opacity-100"
                          />
                        </div>
                      </FormControl>
                    )}
                  />
                  <Controller
                    name={`aiAgentMessageExamples.${index}.agentResponse`}
                    control={methods.control}
                    render={({ field }) => (
                      <FormControl>
                        <div className="grow shrink basis-0 self-stretch flex-col justify-start items-start gap-2 inline-flex">
                          <Textarea
                            disabled
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            placeholder="Write the character's response..."
                            className="self-stretch grow shrink basis-0 p-4 bg-white rounded-xl shadow-[0px_1px_3px_-1px_rgba(103,111,128,0.06)] border border-[#eaeaea] justify-start items-start gap-2 inline-flex disabled:opacity-100"
                          />
                        </div>
                      </FormControl>
                    )}
                  />
                </FormItem>
              ))}
            </div>


            <div className="flex flex-col gap-6">
              <div className="h-8 flex-col justify-start items-start gap-2 inline-flex">
                <div className="justify-start items-start gap-2 inline-flex">
                  <div className="w-6 h-6 relative overflow-hidden">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M8.81931 0.1875C7.6016 6.80199 6.61444 7.7891 0 9.00681C6.61449 10.2245 7.6016 11.2116 8.81931 17.8261C10.037 11.2116 11.0241 10.2245 17.6386 9.00681C11.0241 7.7891 10.037 6.80199 8.81931 0.1875Z"
                        fill="#7D52F4"
                      />
                      <path
                        d="M18.3914 12.5957C17.6171 16.8023 16.9892 17.4301 12.7827 18.2044C16.9892 18.9788 17.6171 19.6067 18.3914 23.8132C19.1658 19.6067 19.7937 18.9788 24.0001 18.2044C19.7936 17.4301 19.1658 16.8023 18.3914 12.5957Z"
                        fill="#7D52F4"
                      />
                    </svg>
                  </div>
                  <div className="text-[#1b1b1b] text-lg font-semibold font-inter">
                    Adjectives
                  </div>
                </div>
                <div className="self-stretch h-[0px] rotate-180 border border-[#eaeaea]"></div>
              </div>
              {methods.watch('aiAgentAdjectives')?.map((adjective, index) => (
                < FormItem key={index} className="h-[80px] w-full justify-start items-start gap-2 flex space-y-0" >
                  <Controller
                    name={`aiAgentAdjectives.${index}`}
                    control={methods.control}
                    render={({
                      field,
                    }: {
                      field: { onChange: (value: string) => void; value: string };
                    }) => (
                      <FormControl>
                        <div className="grow shrink basis-0 self-stretch flex-col justify-start items-start gap-2 inline-flex">
                          <Textarea
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            disabled
                            placeholder="Enter an adjective"
                            className="self-stretch grow shrink basis-0 p-4 bg-white rounded-xl disabled:opacity-100 shadow-[0px_1px_3px_-1px_rgba(103,111,128,0.06)] border border-[#eaeaea] justify-start items-start gap-2 inline-flex"
                          />
                        </div>
                      </FormControl>
                    )}
                  />
                </FormItem >
              ))}
            </div>
            <button
              type="button"
              onClick={() => router.push("?type=my-agents")}
              className="text-white text-base font-semibold bg-[#1B1B1B] w-full rounded-2xl py-3 px-6 hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Back to My Agent
            </button>
          </div >
        </div>
      </form>
    </FormProvider >
  );
};

export default ViewAgent;