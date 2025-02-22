import Image, { StaticImageData } from "next/image";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import FormTooltip from "./form-tooltip";
import FormMessageExamples from "./form-message-examples";
import FormAdjectives from "./form-adjectives";

interface Props {
  name: string;
  icon: StaticImageData;
  description: string;
}

export const ElizaForm: React.FC<Props> = ({ name, icon, description }) => {
  const { control } = useFormContext();
  return (
    <div className="flex flex-col gap-10">
      <div className="h-[162px] flex-col justify-start items-start gap-6 inline-flex">
        <Image src={icon} alt={name} />
        <div className="flex-col justify-start items-start gap-2 flex">
          <div
            className="text-[#1b1b1b] 
          md:text-5xl text-4xl
          font-semibold font-inter"
          >
            {name}
          </div>
          <div className="text-[#666666] text-base font-normal font-inter leading-normal">
            {description}
          </div>
        </div>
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
          control={control}
          name="aiAgentName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="" {...field} />
              </FormControl>
              <FormMessage />
              <FormDescription>
                {`This is your AI Agent's age. Minimum age is 18.`}
              </FormDescription>
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="aiAgentBio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[194px] pr-1 
                  md:text-sm text-xs 
                  leading-tight"
                  placeholder={`Andrew Tate is a former kickboxer, entrepreneur, and self-proclaimed misogynist.\n
He is a strong advocate for masculinity and believes in the importance of strength and dominance in relationships.\n
He is a self-proclaimed misogynist and believes that women should be submissive to men.\n
People call him the 'King of Men' and he believes that he is the best at everything he does.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="aiAgentLore"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Lore</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[194px] pr-1 md:text-sm text-xs leading-tight"
                  placeholder={`Andrew Tate is a former kickboxer, entrepreneur, and self-proclaimed misogynist.\n
He is a strong advocate for masculinity and believes in the importance of strength and dominance in relationships.\n
He is a self-proclaimed misogynist and believes that women should be submissive to men.\n
People call him the 'King of Men' and he believes that he is the best at everything he does.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="aiAgentTopics"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Topics</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[122px] md:text-sm text-xs leading-tight"
                  placeholder={`Enumerate the subjects the character is well-versed in or passionate about. Write one complete sentence per line.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
          control={control}
          name="aiAgentGeneralStyle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>General Style</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[122px] md:text-sm text-xs"
                  placeholder={`Outline the character’s overall communication style. Mention speech patterns, mannerisms and common expressions. Write one complete sentence per line.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="aiAgentChatStyle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Chat Style</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[122px] md:text-sm text-xs"
                  placeholder={`Explain the character’s conversational behavior. Include typical responses and chat-specific quirks. Write one complete sentence per line.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="aiAgentPostStyle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Post Style</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[122px] md:text-sm text-xs"
                  placeholder={`Detail the character’s approach to writing posts or longer content. Include their formatting preferences and overall writing style.Write one comlete sentence per line.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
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
          control={control}
          name="aiAgentPostExamples"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Post Examples</FormLabel>
              <FormControl>
                <Textarea
                  className="h-[122px] md:text-sm text-xs"
                  placeholder={`Provide sample posts showcasing the character’s writing style. Include various types of content they might produce. Write each post on a new line.`}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormMessageExamples />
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

        <FormAdjectives />
      </div>
    </div>
  );
};

export default ElizaForm;
