import { cn } from "@/lib/utils";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormControl, FormItem } from "@/components/ui/form";
import { Textarea } from "../ui/textarea";

export default function FormMessageExamples() {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control: control,
    name: "aiAgentMessageExamples",
  });
  return (
    <div className="w-full flex-col justify-start items-start gap-6 inline-flex">
      <div className="h-9 w-full justify-between items-center inline-flex">
        <div className="text-[#1b1b1b] text-sm font-medium font-inter leading-tight">
          Message Examples
        </div>
        <Button
          type="button"
          className="self-stretch px-4 py-1.5 bg-[#1b1b1b] rounded-[999px] justify-center items-center gap-2 flex"
          onClick={() => append({ message: "", response: "" })}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M10 17.5C5.85775 17.5 2.5 14.1422 2.5 10C2.5 5.85775 5.85775 2.5 10 2.5C14.1422 2.5 17.5 5.85775 17.5 10C17.5 14.1422 14.1422 17.5 10 17.5ZM9.25 9.25H6.25V10.75H9.25V13.75H10.75V10.75H13.75V9.25H10.75V6.25H9.25V9.25Z"
              fill="white"
            />
          </svg>
          <div className="text-white text-base font-semibold font-inter leading-normal">
            Add
          </div>
        </Button>
      </div>
      <div className="self-stretch relative  rounded-xl flex-col md:flex-row justify-center flex-wrap items-start gap-3 inline-flex overflow-hidden">
        {fields.map((field, index) => (
          <MessageExampleField key={field.id} index={index} remove={remove} />
        ))}
      </div>
    </div>
  );
}

const MessageExampleField = ({
  index,
  remove,
}: {
  index: number;
  remove: (index: number) => void;
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  // const socialLinksErrors = errors.socialLinks as FieldErrors<SocialLink[]> | undefined;
  // const platformError = socialLinksErrors?.[index]?.platform?.message || "";
  // const urlError = socialLinksErrors?.[index]?.url?.message || "";

  return (
    <FormItem className="h-[172px] w-full justify-start items-start gap-2 flex space-y-0">
      <div className="w-6 h-6 justify-center items-center flex hover:cursor-pointer" onClick={() => remove(index)}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M12 2C6.49 2 2 6.49 2 12C2 17.51 6.49 22 12 22C17.51 22 22 17.51 22 12C22 6.49 17.51 2 12 2ZM15.92 12.75H7.92C7.51 12.75 7.17 12.41 7.17 12C7.17 11.59 7.51 11.25 7.92 11.25H15.92C16.33 11.25 16.67 11.59 16.67 12C16.67 12.41 16.34 12.75 15.92 12.75Z"
            fill="#1B1B1B"
          />
        </svg>
      </div>
      <Controller
        name={`aiAgentMessageExamples.${index}.userAsk`}
        control={control}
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
                placeholder="Write an example user message..."
                className="self-stretch grow shrink basis-0 p-4 bg-white rounded-xl shadow-[0px_1px_3px_-1px_rgba(103,111,128,0.06)] border border-[#eaeaea] justify-start items-start gap-2 inline-flex"
              />
            </div>
          </FormControl>
        )}
      />
      <Controller
        name={`aiAgentMessageExamples.${index}.agentResponse`}
        control={control}
        render={({ field }) => (
          <FormControl>
            <div className="grow shrink basis-0 self-stretch flex-col justify-start items-start gap-2 inline-flex">
              <Textarea
                value={field.value}
                onChange={(e) => field.onChange(e.target.value)}
                placeholder="Write the character’s response..."
                className="self-stretch grow shrink basis-0 p-4 bg-white rounded-xl shadow-[0px_1px_3px_-1px_rgba(103,111,128,0.06)] border border-[#eaeaea] justify-start items-start gap-2 inline-flex"
              />
            </div>
          </FormControl>
        )}
      />
    </FormItem>
  );
};