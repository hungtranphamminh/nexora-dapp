import Image from "next/image";
import { useRouter } from "next/navigation";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface SwiperCardProps {
  title: string;
  description: string;
  icon: string;
  cover: string;
  link: string;
}

interface SwiperProps {
  cards: SwiperCardProps[];
}

const FeaturedAppsSwiper = ({ cards }: SwiperProps) => {
  const router = useRouter();

  return (
    <div className="relative w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        pagination={{
          clickable: true,
          el: ".swiper-pagination-custom", // Custom pagination element
          bulletClass: "swiper-pagination-bullet-custom",
          bulletActiveClass: "swiper-pagination-bullet-active-custom",
          renderBullet: function (index, className) {
            return `<span class="${className}"></span>`;
          },
        }}
        loop={true}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: true,
        }}
        watchSlidesProgress
      >
        {cards.map((card, index) => (
          <SwiperSlide
            key={index}
            className="!w-full !h-[382px] md:!h-[299px] overflow-y-hidden"
          >
            <div className="w-full cursor-pointer p-[1px] relative h-full">
              <div className="absolute w-full h-full p-[2px] top-0 left-0 z-0 rounded-[34px]">
                <div className="w-full h-full relative">
                  <Image
                    src={card.cover}
                    alt="cover"
                    fill
                    style={{
                      objectFit: "cover",
                    }}
                    className="rounded-[32px]"
                  />
                </div>
              </div>

              {/*bg-[url('/images/app-store/featured-bg.png')] bg-cover bg-no-repeat bg-left bg-white*/}
              <div
                className="relative z-10
                h-full
                rounded-[32px]
                md:pl-10 md:pr-16 md:py-16
                pl-4 py-8 pr-6
                "
              >
                <div
                  className="flex flex-col-reverse gap-6
                md:items-center md:flex-row md:gap-0
                justify-between"
                >
                  <div className="flex flex-col">
                    {/* app title */}
                    <h3 className="text-[32px] tracking-[-0.8px] text-3xl text-white font-semibold line-clamp-2">
                      {card.title}
                    </h3>

                    {/* app description */}
                    <p
                      className="mt-2 mb-6 
                    h-[40px] line-clamp-2 md:max-w-[800px]
                     text-[14px] leading-5 tracking-[-0.14px] font-medium text-[#fff]"
                    >
                      {card.description}
                    </p>
                    <button
                      onClick={() => router.push(card.link)}
                      className="w-fit rounded-xl border border-[rgba(235,253,255,0.50)] 
                      bg-[linear-gradient(180deg,rgba(235,253,255,0.50)_0%,rgba(142,201,255,0.50)_100%)]
                      hover:scale-105
                      hover:bg-[linear-gradient(180deg,rgba(235,253,255,0.50)_0%,rgba(142,201,255,0.50)_100%)]
                      transition-all duration-300 ease-in-out
                      p-1 shadow-[4px_4px_32px_0px_rgba(35,98,144,0.12)]"
                    >
                      <div className="rounded-lg px-10 py-2 text-[#0E121B] bg-white flex gap-2 items-center text-[16px] leading-6 font-semibold tracking-[-0.16px]">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="21"
                          height="20"
                          viewBox="0 0 21 20"
                          fill="none"
                        >
                          <g clipPath="url(#clip0_18061_34009)">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M13.7162 12.4899C10.0606 12.4899 7.10808 9.52566 7.10808 5.88184C7.10808 9.52566 4.14382 12.4899 0.5 12.4899C4.14382 12.4899 7.10808 15.4425 7.10808 19.0863C7.10808 15.4425 10.0606 12.4899 13.7162 12.4899Z"
                              fill="#0684F9"
                            />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M20.5 15.8992C18.4965 15.8992 16.8796 14.2706 16.8796 12.2788C16.8796 14.2706 15.251 15.8992 13.2592 15.8992C15.251 15.8992 16.8796 17.5161 16.8796 19.5196C16.8796 17.5161 18.4965 15.8992 20.5 15.8992Z"
                              fill="#0684F9"
                            />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M18.4145 4.88586C15.9775 4.88586 14.0091 2.91749 14.0091 0.480469C14.0091 2.91749 12.0407 4.88586 9.6037 4.88586C12.0407 4.88586 14.0091 6.85422 14.0091 9.29125C14.0091 6.85422 15.9775 4.88586 18.4145 4.88586Z"
                              fill="#0684F9"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_18061_34009">
                              <rect
                                width="20"
                                height="20"
                                fill="white"
                                transform="translate(0.5)"
                              />
                            </clipPath>
                          </defs>
                        </svg>
                        Try Now
                      </div>
                    </button>
                  </div>

                  {/* app icon - author icon ? */}
                  <Image
                    src={card.icon}
                    alt="icon"
                    width={161.333}
                    height={161.333}
                    className="shrink-0 hidden md:block rounded-full"
                  />

                  <Image
                    src={card.icon}
                    alt="icon"
                    width={100.833}
                    height={100.833}
                    className="shrink-0 block md:hidden rounded-full"
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        {/* Custom pagination container */}
        <div className="swiper-pagination-custom flex justify-center items-center gap-2 mt-8" />
      </Swiper>
    </div>
  );
};

export default FeaturedAppsSwiper;
