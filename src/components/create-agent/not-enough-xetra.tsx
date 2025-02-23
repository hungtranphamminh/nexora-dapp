import { useNotEnoughXetraStore } from "@/store/use-not-enoug-xetra-store";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";

export default function NotEnoughXetraDialog() {
  const { isOpen } = useNotEnoughXetraStore();
  return (
    <Dialog open={isOpen} onOpenChange={useNotEnoughXetraStore().close}>
      <DialogContent className="w-[368px] h-[329px] p-6 bg-neutral-50 rounded-3xl border-4 border-white flex-col justify-start items-center gap-[30px] inline-flex overflow-hidden">
        <div className="w-[100px] h-[100px] relative">
          <div className="w-[100px] h-[100px] left-0 top-0 absolute bg-[#ffebec] rounded-full" />
          <div className="w-[46px] left-[27px] top-[27px] absolute justify-center items-center inline-flex">
            <div className="w-12 h-12 relative flex-col justify-start items-start flex overflow-hidden">
              <div className="w-[45.94px] h-12 relative">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M24 48C36.6853 48 46.9688 37.2548 46.9688 24C46.9688 10.7452 36.6853 0 24 0C11.3147 0 1.03125 10.7452 1.03125 24C1.03125 37.2548 11.3147 48 24 48Z"
                    fill="#E88102"
                  />
                  <path
                    d="M24 45.4688C36.5558 45.4688 46.7344 35.2902 46.7344 22.7344C46.7344 10.1785 36.5558 0 24 0C11.4442 0 1.26562 10.1785 1.26562 22.7344C1.26562 35.2902 11.4442 45.4688 24 45.4688Z"
                    fill="#FDD835"
                  />
                  <path
                    opacity="0.5"
                    d="M33.0758 1.88477L3.15078 31.8004C2.14766 29.5035 1.51953 27.0098 1.33203 24.3941L25.6602 0.0566406C28.2758 0.253516 30.7695 0.881641 33.0758 1.88477Z"
                    fill="white"
                  />
                  <path
                    opacity="0.5"
                    d="M43.8094 11.5781L12.8437 42.5437C10.9125 41.4562 9.16875 40.0969 7.64062 38.5125L39.7875 6.375C41.3625 7.89375 42.7219 9.64687 43.8094 11.5781Z"
                    fill="white"
                  />
                  <path
                    opacity="0.5"
                    d="M38.86 5.52109L6.79746 37.5836C6.30059 37.0023 5.82246 36.393 5.38184 35.7648L37.0412 4.10547C37.6693 4.54609 38.2787 5.02422 38.86 5.52109Z"
                    fill="white"
                  />
                  <path
                    opacity="0.5"
                    d="M46.0225 17.0621L18.3287 44.7559C17.4943 44.5402 16.6787 44.2777 15.8818 43.9777L45.2443 14.6152C45.5443 15.4121 45.8068 16.2277 46.0225 17.0621Z"
                    fill="white"
                  />
                  <path
                    opacity="0.5"
                    d="M46.7344 22.7344C46.7344 22.8938 46.7344 23.0437 46.725 23.2031C46.4812 10.8656 36.4031 0.9375 24 0.9375C11.5969 0.9375 1.51875 10.8656 1.275 23.2031C1.275 23.0437 1.26562 22.8938 1.26562 22.7344C1.26562 10.1813 11.4469 0 24 0C36.5531 0 46.7344 10.1813 46.7344 22.7344Z"
                    fill="white"
                  />
                  <path
                    opacity="0.5"
                    d="M42.4688 23.7188C42.4688 33.5531 34.4906 41.5312 24.6562 41.5312C19.1344 41.5312 14.1938 39.0094 10.9219 35.0625C14.175 38.5781 18.825 40.7812 24 40.7812C33.8344 40.7812 41.8125 32.8031 41.8125 22.9688C41.8125 18.6562 40.2844 14.7094 37.7344 11.625C40.6687 14.8031 42.4688 19.05 42.4688 23.7188Z"
                    fill="white"
                  />
                  <path
                    d="M24 40.7812C33.8376 40.7812 41.8125 32.8063 41.8125 22.9688C41.8125 13.1312 33.8376 5.15625 24 5.15625C14.1624 5.15625 6.1875 13.1312 6.1875 22.9688C6.1875 32.8063 14.1624 40.7812 24 40.7812Z"
                    fill="#F39E09"
                  />
                  <path
                    d="M37.5 11.3438C34.3781 8.65312 30.3188 7.03125 25.875 7.03125C16.0406 7.03125 8.0625 15.0094 8.0625 24.8438C8.0625 29.2875 9.68437 33.3469 12.375 36.4688C8.5875 33.1969 6.1875 28.3687 6.1875 22.9688C6.1875 13.1344 14.1656 5.15625 24 5.15625C29.3906 5.15625 34.2281 7.55625 37.5 11.3438Z"
                    fill="#E88102"
                  />
                  <path
                    opacity="0.25"
                    d="M38.8594 13.1344C27.3281 17.1844 18.0656 26.0813 13.5281 37.3781C13.1344 37.0875 12.75 36.7875 12.375 36.4594C9.68437 33.3375 8.0625 29.2781 8.0625 24.8438C8.0625 15.0094 16.0406 7.03125 25.875 7.03125C30.3188 7.03125 34.3781 8.65313 37.4906 11.3438C37.9875 11.9156 38.4375 12.5156 38.8594 13.1344Z"
                    fill="white"
                  />
                  <g filter="url(#filter0_d_190_2389)">
                    <path
                      d="M31.7143 16.2857H28.9286V13.5H26.1429V16.2857H23.3571V13.5H20.5714V16.2857H17.7857V19.0714H15V21.8571H17.7857V24.6429H15V27.4286H17.7857V30.2143H20.5714V33H23.3571V30.2143H26.1429V33H28.9286V30.2143H31.7143V27.4286H34.5V24.6429H31.7143V21.8571H34.5V19.0714H31.7143V16.2857ZM23.3571 21.8571H26.1429V24.6429H23.3571V21.8571Z"
                      fill="#FDD835"
                    />
                  </g>
                  <mask
                    id="mask0_190_2389"
                    maskUnits="userSpaceOnUse"
                    x="15"
                    y="13"
                    width="20"
                    height="20"
                  >
                    <path
                      d="M31.7143 16.2857H28.9286V13.5H26.1429V16.2857H23.3571V13.5H20.5714V16.2857H17.7857V19.0714H15V21.8571H17.7857V24.6429H15V27.4286H17.7857V30.2143H20.5714V33H23.3571V30.2143H26.1429V33H28.9286V30.2143H31.7143V27.4286H34.5V24.6429H31.7143V21.8571H34.5V19.0714H31.7143V16.2857ZM23.3571 21.8571H26.1429V24.6429H23.3571V21.8571Z"
                      fill="#FDD835"
                    />
                  </mask>
                  <g mask="url(#mask0_190_2389)">
                    <path
                      opacity="0.5"
                      d="M34.7437 3.32812L4.81875 33.2438C3.81562 30.9469 3.1875 28.4531 3 25.8375L27.3281 1.5C29.9437 1.69687 32.4375 2.325 34.7437 3.32812Z"
                      fill="white"
                    />
                    <path
                      opacity="0.5"
                      d="M45.4773 13.0215L14.5117 43.9871C12.5805 42.8996 10.8367 41.5402 9.30859 39.9559L41.4555 7.81836C43.0305 9.33711 44.3898 11.0902 45.4773 13.0215Z"
                      fill="white"
                    />
                    <path
                      opacity="0.5"
                      d="M40.5289 6.96445L8.46641 39.027C7.96953 38.4457 7.49141 37.8363 7.05078 37.2082L38.7102 5.54883C39.3383 5.98945 39.9477 6.46758 40.5289 6.96445Z"
                      fill="white"
                    />
                    <path
                      opacity="0.5"
                      d="M47.6914 18.5055L19.9977 46.1992C19.1633 45.9836 18.3477 45.7211 17.5508 45.4211L46.9133 16.0586C47.2133 16.8555 47.4758 17.6711 47.6914 18.5055Z"
                      fill="white"
                    />
                  </g>
                  <defs>
                    <filter
                      id="filter0_d_190_2389"
                      x="15"
                      y="13.5"
                      width="19.5"
                      height="21.5"
                      filterUnits="userSpaceOnUse"
                      color-interpolation-filters="sRGB"
                    >
                      <feFlood flood-opacity="0" result="BackgroundImageFix" />
                      <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                      />
                      <feOffset dy="2" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0.858824 0 0 0 0 0.403922 0 0 0 0 0.0156863 0 0 0 1 0"
                      />
                      <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_190_2389"
                      />
                      <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_190_2389"
                        result="shape"
                      />
                    </filter>
                  </defs>
                </svg>
              </div>
              <div className="w-[19.50px] h-[19.50px] relative">
                <div className="w-[44.69px] h-[44.70px] left-[-12px] top-[-12px] absolute"></div>
              </div>
            </div>
          </div>
          <div className="w-[19.50px] h-[18.07px] left-[57px] top-[58px] absolute">
            <svg
              width="24"
              height="23"
              viewBox="0 0 24 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <mask
                id="path-1-outside-1_190_2390"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="24"
                height="23"
                fill="black"
              >
                <rect fill="white" width="24" height="23" />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M12.5663 2.08098C12.0264 1.97301 11.4705 1.97301 10.9306 2.08098C9.73094 2.32091 8.69715 3.07552 8.10301 4.14498L2.49344 14.2422C2.16982 14.8247 2 15.4801 2 16.1464C2 18.312 3.75552 20.0675 5.92105 20.0675H17.5758C19.7414 20.0675 21.4969 18.312 21.4969 16.1464C21.4969 15.4801 21.327 14.8247 21.0034 14.2422L15.3939 4.14498C14.7997 3.07552 13.7659 2.32091 12.5663 2.08098Z"
                />
              </mask>
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12.5663 2.08098C12.0264 1.97301 11.4705 1.97301 10.9306 2.08098C9.73094 2.32091 8.69715 3.07552 8.10301 4.14498L2.49344 14.2422C2.16982 14.8247 2 15.4801 2 16.1464C2 18.312 3.75552 20.0675 5.92105 20.0675H17.5758C19.7414 20.0675 21.4969 18.312 21.4969 16.1464C21.4969 15.4801 21.327 14.8247 21.0034 14.2422L15.3939 4.14498C14.7997 3.07552 13.7659 2.32091 12.5663 2.08098Z"
                fill="#FB3748"
              />
              <path
                d="M10.9306 2.08098L11.3228 4.04214V4.04214L10.9306 2.08098ZM12.5663 2.08098L12.174 4.04214L12.174 4.04214L12.5663 2.08098ZM8.10301 4.14498L6.3547 3.17369V3.17369L8.10301 4.14498ZM2.49344 14.2422L0.745121 13.2709H0.745121L2.49344 14.2422ZM21.0034 14.2422L22.7517 13.2709L22.7517 13.2709L21.0034 14.2422ZM15.3939 4.14498L13.6455 5.11626V5.11626L15.3939 4.14498ZM11.3228 4.04214C11.6038 3.98595 11.8931 3.98595 12.174 4.04214L12.9585 0.119821C12.1597 -0.0399404 11.3372 -0.0399404 10.5384 0.119821L11.3228 4.04214ZM9.85133 5.11626C10.1605 4.55971 10.6985 4.16701 11.3228 4.04214L10.5384 0.119821C8.76336 0.47482 7.23378 1.59134 6.3547 3.17369L9.85133 5.11626ZM4.24175 15.2135L9.85133 5.11626L6.3547 3.17369L0.745121 13.2709L4.24175 15.2135ZM4 16.1464C4 15.82 4.0832 15.4989 4.24175 15.2135L0.745121 13.2709C0.256444 14.1506 0 15.1402 0 16.1464H4ZM5.92105 18.0675C4.86008 18.0675 4 17.2074 4 16.1464H0C0 19.4166 2.65095 22.0675 5.92105 22.0675V18.0675ZM17.5758 18.0675H5.92105V22.0675H17.5758V18.0675ZM19.4969 16.1464C19.4969 17.2074 18.6368 18.0675 17.5758 18.0675V22.0675C20.8459 22.0675 23.4969 19.4166 23.4969 16.1464H19.4969ZM19.2551 15.2135C19.4137 15.4989 19.4969 15.82 19.4969 16.1464H23.4969C23.4969 15.1402 23.2404 14.1506 22.7517 13.2709L19.2551 15.2135ZM13.6455 5.11626L19.2551 15.2135L22.7517 13.2709L17.1422 3.17369L13.6455 5.11626ZM12.174 4.04214C12.7984 4.16701 13.3363 4.55971 13.6455 5.11626L17.1422 3.17369C16.2631 1.59134 14.7335 0.47482 12.9585 0.119821L12.174 4.04214Z"
                fill="#FFEBEC"
                mask="url(#path-1-outside-1_190_2390)"
              />
              <path
                d="M11.748 8.05139L11.748 11.6787"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M11.748 14.3991L11.748 14.8525"
                stroke="white"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
        <div className="self-stretch h-[77px] flex-col justify-start items-center gap-2 flex">
          <div className="text-center text-[#1b1b1b] text-2xl font-semibold font-inter">
            Not Enough NEXORA 😔
          </div>
          <div className="self-stretch text-center text-[#666666] text-sm font-normal font-inter leading-tight">
            Make sure your wallet is connected and has sufficient funds before
            proceeding.
          </div>
        </div>
        <DialogClose asChild>
          <Button
            variant={"ghost"}
            className="self-stretch px-6 py-3 bg-[#eaeaea] rounded-[999px] justify-center items-center gap-2 inline-flex overflow-hidden"
          >
            <div className="text-[#1b1b1b] text-sm font-semibold font-inter leading-tight">
              Close
            </div>
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
