import { cn } from "@/lib/utils";
import { Controller, useFormContext } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormItem } from "@/components/ui/form";

const features = [
  {
    value: "x-access",
    icon: "🐦",
    name: "X Access",
    description: "🔥 Burn 1 $NEXORA",
  },
  {
    value: "discord-access",
    icon: "👾",
    name: "Discord Access",
    description: "🔥 Burn 1 $NEXORA",
  },
  {
    value: "twitter-access",
    icon: "💬",
    name: "Twitter Access",
    description: "🔥 Burn 1 $NEXORA",
  },
  {
    value: "telegram-access",
    icon: "📱",
    name: "Telegram Access",
    description: "🔥 Burn 1 $NEXORA",
  },
  {
    value: "twitter-access-2",
    icon: "⚡",
    name: "Twitter Access",
    description: "🔥 Burn 1 $NEXORA",
  },
];
export default function FormFeatures() {
  const isLocked = false;
  const form = useFormContext();
  return (
    <FormItem>
      <Controller
        control={form.control}
        name="features"
        render={({ field }) => (
          <div className="w-full flex-col justify-start items-start gap-4 inline-flex">
            <div className="self-stretch justify-start items-start gap-2 inline-flex">
              <div className="text-[#1b1b1b] text-2xl font-semibold font-inter">
                Feature
              </div>
            </div>
            <div className="self-stretch relative p-3 bg-[#f5f5f7]  rounded-xl flex-col md:flex-row justify-center flex-wrap items-start gap-3 inline-flex overflow-hidden">
              {isLocked && (
                <div className="absolute top-0 left-0 size-full p-10 bg-white/80 backdrop-blur-[10px] flex-col justify-center items-center gap-4 inline-flex overflow-hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="80"
                    height="85"
                    viewBox="0 0 80 85"
                    fill="none"
                  >
                    <g filter="url(#filter0_d_190_2381)">
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M27 35V29C27 25.5522 28.3696 22.2456 30.8076 19.8076C33.2456 17.3696 36.5522 16 40 16C43.4478 16 46.7544 17.3696 49.1924 19.8076C51.6304 22.2456 53 25.5522 53 29V35H54C57.3137 35 60 37.6863 60 41V55C60 58.3137 57.3137 61 54 61H26C22.6863 61 20 58.3137 20 55V41C20 37.6863 22.6863 35 26 35H27ZM35.0503 24.0503C36.363 22.7375 38.1435 22 40 22C41.8565 22 43.637 22.7375 44.9497 24.0503C46.2625 25.363 47 27.1435 47 29V35H33V29C33 27.1435 33.7375 25.363 35.0503 24.0503Z"
                        fill="#FF306E"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_d_190_2381"
                        x="0"
                        y="0"
                        width="80"
                        height="85"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood
                          flood-opacity="0"
                          result="BackgroundImageFix"
                        />
                        <feColorMatrix
                          in="SourceAlpha"
                          type="matrix"
                          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                          result="hardAlpha"
                        />
                        <feOffset dy="4" />
                        <feGaussianBlur stdDeviation="10" />
                        <feComposite in2="hardAlpha" operator="out" />
                        <feColorMatrix
                          type="matrix"
                          values="0 0 0 0 1 0 0 0 0 0.189688 0 0 0 0 0.432782 0 0 0 0.5 0"
                        />
                        <feBlend
                          mode="normal"
                          in2="BackgroundImageFix"
                          result="effect1_dropShadow_190_2381"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_dropShadow_190_2381"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                  <div className=" text-center text-[#1b1b1b] text-lg font-semibold font-inter">
                    {`Please unlock on your agent's page under the features tab
                    after creation.`}
                  </div>
                </div>
              )}
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="w-full md:w-[180px] h-[170px] py-4 bg-white rounded-xl border border-[#d8d8d8] flex-col justify-start items-center gap-4 inline-flex overflow-hidden"
                >
                  <div className="text-[#1b1b1b] text-2xl font-bold font-inter">
                    {feature.icon}
                  </div>
                  <div className="flex-col justify-start items-center gap-2 flex">
                    <div className="text-[#1b1b1b] text-lg font-semibold font-inter">
                      {feature.name}
                    </div>
                    <div className="text-[#666666] text-sm font-normal font-inter leading-tight">
                      {feature.description}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    type="button"
                    className={cn(
                      "px-4 py-2 rounded-[999px] border border-[#0684F9] justify-center items-center gap-2 inline-flex overflow-hidden text-center text-[#0684F9] text-xs font-medium font-inter leading-none hover:text-[#ff306e]"
                    )}
                    onClick={() => {
                      if (field.value.includes(feature.value)) {
                        // remove
                        field.onChange(
                          field.value.filter(
                            (value: string) => value !== feature.value
                          )
                        );
                      } else {
                        // add
                        field.onChange([...field.value, feature.value]);
                      }
                    }}
                  >
                    <div className={cn("")}>
                      {field.value.includes(feature.value)
                        ? "Disable"
                        : "Enable"}
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      />
    </FormItem>
  );
}