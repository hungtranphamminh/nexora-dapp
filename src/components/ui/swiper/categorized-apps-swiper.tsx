import arrowIcon from "@/images/app-store/arrow-right.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";
import "swiper/css";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface SwiperCardProps {
  title: string;
  description: string;
  icon: string;
  id: string;
  type: string;
  cover?: string;
}

interface SwiperProps {
  category: string;
  cards: SwiperCardProps[];
}

const CategorizedAppsSwiper = ({ category, cards }: SwiperProps) => {
  const router = useRouter();

  const handleTryApp = (id: string, type: string) => {
    if (type === "prebuilt") {
      router.push(`?type=pb-apps&appId=${id}&tag=${category}`);
    } else {
      router.push(`?type=chat&chatId=${id}&og=store`);
    }
  };

  return (
    <div className="relative w-full ">
      <h2 className="mb-4 text-[24px] font-semibold leading-normal tracking-[-0.48px] text-primary-black">
        {category}
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: null, // Disable previous button
        }}
        loop={true}
        slidesPerView={"auto"}
        spaceBetween={16}
        watchSlidesProgress
      >
        {cards.map((card, index) => (
          <SwiperSlide key={index} className="!w-[260px]">
            <div
              className="w-full rounded-3xl relative group min-h-[347px]"
            >
              <div
                className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(130deg,#8EC9FF_9%,#FF306E_56%,#F1D789_95%)] rounded-3xl opacity-0
              transition-all duration-300 ease-in-out
              group-hover:opacity-20
              "
              ></div>

              <div className="bg-white rounded-2xl shadow-sm z-20 h-full">
                {card.cover && (
                  <div className="w-full h-full absolute top-0 left-0 rounded-2xl">
                    <div className="w-full h-full relative">
                      <Image
                        src={card.cover}
                        alt="icon"
                        fill
                        style={{ objectFit: "cover" }}
                        className="rounded-2xl"
                      />
                    </div>
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-[rgba(255,255,255,0.50)] font-semibold text-lg text-white backdrop-blur-[10px] rounded-xl py-3 px-4 shadow-[0px_4px_10px_0px_#FFF_inset]">
                  {index + 1}
                </div>

                <div className="w-full h-full  flex flex-col justify-end px-4 pb-4 z-30 absolute rounded-2xl pt-16 bg-gradient-to-t from-black via-black via-[20%] to-transparent">
                  {/* app title */}
                  <h3 className="font-semibold text-[16px] leading-6 tracking-[-0.16px] text-white mb-1.5 mt-4">
                    {card.title}
                  </h3>

                  {/* app description */}
                  <p className="text-[#AEAEAE] text-[12px] leading-4 font-normal tracking-[-0.12px] h-[48px] line-clamp-3">
                    {card.description}
                  </p>

                  {/* app button */}
                  <button
                    onClick={() => handleTryApp(card.id, card.type)}
                    className="mt-8 w-full rounded-xl py-2 flex items-center justify-center gap-2 p-1 bg-white hover:opacity-70 transition-opacity"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8.81931 0.1875C7.6016 6.80199 6.61444 7.7891 0 9.00681C6.61449 10.2245 7.6016 11.2116 8.81931 17.8261C10.037 11.2116 11.0241 10.2245 17.6386 9.00681C11.0241 7.7891 10.037 6.80199 8.81931 0.1875Z" fill="#7D52F4"></path><path d="M18.3914 12.5957C17.6171 16.8023 16.9892 17.4301 12.7827 18.2044C16.9892 18.9788 17.6171 19.6067 18.3914 23.8132C19.1658 19.6067 19.7937 18.9788 24.0001 18.2044C19.7936 17.4301 19.1658 16.8023 18.3914 12.5957Z" fill="#7D52F4"></path></svg>
                    <div
                      className="text-[#0E121B
                  text-[14px] leading-5 font-semibold tracking-[-0.14px]
                "
                    >
                      Try Now
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <button
          className="swiper-button-next absolute z-10 right-2.5 top-1/2 -translate-y-1/2 
          border-[1.364px] border-[#EAEAEA] bg-[rgba(194,194,194,0.10)]
          shadow-[0px_15px_20px_0px_rgba(0,0,0,0.05)]
          backdrop-blur-[13.636363983154297px]
        w-[60px] h-[60px]  rounded-full flex items-center justify-center transition-colors"
        >
          <Image
            src={arrowIcon}
            alt="arrow icon"
            width={32.73}
            height={32.73}
          />
        </button>
      </Swiper>
    </div>
  );
};

export default CategorizedAppsSwiper;
