import type {
  Form,
  UseMultiStepFormTypeOptions,
} from "@/types/multi-step-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import Step1 from "./step-1";
import Step2 from "./step-2";
import Step3 from "./step-3";

import buildMultiStepForm from "@/lib/multi-step-form";
import { createAgent } from "@/services/agent";
import { useXAccount } from "@/store/use-x-account";
import { triggerToast } from "@/utils/trigger-toast";
import { useRouter } from "next/navigation";
import { useAccount } from "wagmi";

//  1 - Define the full fields for the entire form
export const CreateAgentFormSchema = z.object({
  deploymentType: z.enum(["verifiable", "non-verifiable"]),
  template: z.enum(["agentkit", "baseagent", "eliza", "customagent"]),
  aiAgentPrefixName: z.string(),
  aiAgentName: z.string(),
  aiAgentAge: z
    .string()
    .nullable()
    .refine((val) => !Number.isNaN(val), {
      message: "Age must be a number",
    })
    .refine((val) => val && parseInt(val, 10) >= 18, {
      message: "Age must be at least 18",
    }),
  aiAgentBio: z.string(),
  aiAgentLore: z.string(),
  aiAgentTopics: z.string(),
  aiAgentGeneralStyle: z.string(),
  aiAgentChatStyle: z.string(),
  aiAgentPostStyle: z.string(),
  aiAgentAdjectives: z.array(z.string()),
  aiAgentPostExamples: z.string(),
  aiAgentMessageExamples: z.array(
    z.object({
      userAsk: z.string(),
      agentResponse: z.string(),
    })
  ),
  aiAgentKnowledge: z.string(),
  aiAgentOpenAIKey: z.string(),
  aiAgentApiKeyName: z.string(),
  aiAgentPrivateKey: z.string(),
  features: z.array(z.string()),
});

//  2 - create the type
export type CreateAgentFormType = z.infer<typeof CreateAgentFormSchema>;

//  3 - Initial Data for fields
export const initialFormData: CreateAgentFormType = {
  deploymentType: "verifiable",
  template: "eliza",
  aiAgentPrefixName: "",
  aiAgentName: "",
  aiAgentBio: "",
  aiAgentLore: "",
  aiAgentTopics: "",
  aiAgentAge: "18",
  aiAgentGeneralStyle: "",
  aiAgentChatStyle: "",
  aiAgentPostStyle: "",
  aiAgentPostExamples: "",
  aiAgentMessageExamples: [{ agentResponse: "", userAsk: "" }],
  aiAgentAdjectives: [],
  aiAgentKnowledge: "",
  aiAgentOpenAIKey: "",
  aiAgentApiKeyName: "",
  aiAgentPrivateKey: "",
  features: [],
};

//  4 - Define the final end step submit function
const useSaveFormData = (): SubmitHandler<CreateAgentFormType> => {
  const router = useRouter();

  const { address: creatorAddress } = useAccount();

  const saveFormData: SubmitHandler<CreateAgentFormType> = async (values) => {
    const address = creatorAddress ?? "0x12312312";
    const state = useXAccount.getState();
    const response = await createAgent(address, {
      userId: state.id,
      name: values.aiAgentName,
      knowledge: values.aiAgentKnowledge!.split("\n"),
      adjectives: values.aiAgentAdjectives,
      lore: values.aiAgentLore!.split("\n"),
      style: {
        all: values.aiAgentGeneralStyle.split("\n"),
        chat: values.aiAgentChatStyle.split("\n"),
        post: values.aiAgentPostStyle.split("\n"),
      },
      bio: values.aiAgentBio!.split("\n"),
      messageExamples: values.aiAgentMessageExamples,
      postExamples: values.aiAgentPostExamples.split("\n"),
      topics: values.aiAgentTopics.split("\n"),
    });

    if (response.data) {
      triggerToast("success", "Agent created successfully");
      router.push("/?type=my-agents");
    }
  };

  return saveFormData;
};

export default useSaveFormData;

//  5 - Define the steps and sub-forms and each field for step
export const forms: Form<CreateAgentFormType>[] = [
  {
    id: 1,
    label: "Deploy",
    form: Step1,
    fields: ["deploymentType", "template"],
  },
  {
    id: 2,
    label: "Template",
    form: Step2,
    fields: [
      "aiAgentAge",
      "aiAgentBio",
      "aiAgentPrefixName",
      "aiAgentName",
      "aiAgentGeneralStyle",
      "aiAgentChatStyle",
      "aiAgentPostStyle",
      "aiAgentPostExamples",
      "aiAgentMessageExamples",
      "aiAgentLore",
      "aiAgentAdjectives",
      "aiAgentKnowledge",
      "aiAgentOpenAIKey",
      "aiAgentApiKeyName",
      "aiAgentPrivateKey",
    ],
  },
  {
    id: 3,
    label: "Integration",
    form: Step3,
    fields: ["features"],
  },
];

//  6 - Define initial Form Options
const initialFormOptions: UseMultiStepFormTypeOptions<CreateAgentFormType> = {
  schema: CreateAgentFormSchema,
  currentStep: 0,
  setCurrentStep: (value) => {},
  forms,
};

// 7 - Build the Context and Provider
export const {
  FormContext: CreateAgentFormContext,
  FormProvider: CreateAgentProvider,
} = buildMultiStepForm(
  initialFormOptions,
  CreateAgentFormSchema,
  initialFormData
);
