import { CONTRACTS } from "@/constants/contracts";
import useUserStakes from "@/hooks/useUserStakes";
import { usePopupStore } from "@/store/use-popup-store";
import { useStakeStore } from "@/store/use-stake-store";
import { useAppKit } from "@reown/appkit/react";
import { useEffect, useState } from "react";
import { Address } from "viem";
import { useAccount, useBalance } from "wagmi";

const StakeSection = () => {
  const { address } = useAccount();
  const [inputValue, setInputValue] = useState("");
  const [isValidAmount, setIsValidAmount] = useState(false);
  const { open } = useAppKit();
  const { open: openPopup } = usePopupStore();
  const { setField, isLoading } = useStakeStore();
  const { totalStaked } = useUserStakes();

  const { data: balance, refetch } = useBalance({
    address: address,
    token: CONTRACTS.MockToken as Address,
  });

  const cards = [
    {
      title: "APY",
      value: "10%",
    },
    {
      title: "Your stake",
      value: `${Number(totalStaked).toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 3,
      })} $Nexora`,
    },
    {
      title: "Balance",
      value: `${Number(balance?.formatted || 0).toLocaleString(undefined, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 3,
      })} $Nexora`,
    },
  ];

  const stakingInfo = [
    {
      label: "LOCK PERIOD",
      value: "30 days",
    },
    {
      label: "EARLY UNSTAKE FEE",
      value: "20% linear",
    },
    {
      label: "MAX WALLET STAKE",
      value: "100,000",
    },
    {
      label: "MAX POOL STAKE",
      value: "10,000,000",
    },
  ];

  const percentageButtons = [
    { value: 0.1, label: "10%" },
    { value: 0.25, label: "25%" },
    { value: 0.5, label: "50%" },
    { value: 1, label: "Max" },
  ];

  const handleInputChange = (e: { target: { value: string } }) => {
    const value = e.target.value.replace(/[^0-9.]/g, "");
    if (
      value === "" ||
      (Number(value) >= 0 && Number(value) <= Number(balance?.formatted || 0))
    ) {
      setInputValue(value);
    }
  };

  const handlePercentageClick = (percentage: number) => {
    if (balance) {
      const newValue = Number(balance.formatted) * percentage;
      setInputValue(newValue.toString());
    }
  };

  useEffect(() => {
    const numValue = Number(inputValue);
    const balanceValue = Number(balance?.formatted || 0);
    setIsValidAmount(
      numValue > 0 && numValue <= balanceValue && numValue <= 100000 // MAX_WALLET_STAKE
    );
  }, [inputValue, balance]);

  useEffect(() => {
    refetch();
  }, [isLoading]);

  return (
    <div className="p-6 rounded-3xl bg-white shadow-[0px_0px_24px_0px_rgba(16,24,40,0.04)] md:mx-10 mx-4 flex flex-col gap-4">
      <h1 className="text-[#1B1B1B] text-2xl font-semibold">Stake and Earn</h1>
      <div className="flex md:flex-row flex-col gap-3 w-full">
        <div className="flex flex-col gap-[10px] md:min-w-[700px]">
          <div className="flex md:flex-row flex-col gap-[10px] w-full">
            {cards.map((card, index) => (
              <div
                key={index}
                className="bg-[#F5F5F7] rounded-xl p-4 flex flex-col gap-2 md:min-h-[201px] w-full md:max-w-[226px] flex-1 relative overflow-hidden"
              >
                <span className="h-[44px] w-[4px] rounded-e-sm bg-[#0684F9] absolute top-[13px] left-0"></span>
                <span className="text-[#666666] text-sm">{card.title}</span>
                <span className="text-[#1B1B1B] text-2xl font-semibold">
                  {card.value}
                </span>
              </div>
            ))}
          </div>
          <div className="flex bg-[#F5F5F7] rounded-xl min-h-[120px] w-full md:flex-row flex-col">
            {stakingInfo.map((info, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 p-4 flex-1 justify-center items-center"
              >
                <span className="text-[#0684F9] text-xl font-semibold">
                  {info.value}
                </span>
                <span className="text-[#666666] text-sm uppercase">
                  {info.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 rounded-[20px] relative flex-1 w-full border flex flex-col justify-between bg-[linear-gradient(134deg,#4DD8FF_6.63%,#0684F9_40.95%,#044E93_91.99%)] border-[#EAEAEA] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.06),0px_1px_2px_0px_rgba(16,24,40,0.04)]">
          <div className="absolute right-0 top-[20%] flex z-0 items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="87"
              height="174"
              viewBox="0 0 87 174"
              fill="none"
            >
              <g opacity="0.2">
                <path
                  d="M86.9378 58.501L99.3288 80.9348H74.5469L86.9378 58.501Z"
                  fill="white"
                />
                <path
                  d="M86.938 106.991L74.547 84.5666L99.3289 84.5666L86.938 106.991Z"
                  fill="url(#paint0_linear_18086_32683)"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M38.2122 48.1342C47.6425 35.9998 61.2564 27.8151 76.3964 25.1777L78.4232 36.813C66.1771 38.9462 55.1654 45.5665 47.5377 55.3815C39.9099 65.1965 36.2136 77.5018 37.1701 89.8955C38.1266 102.289 43.6674 113.882 52.7109 122.41C61.7544 130.938 73.6515 135.79 86.0799 136.019C98.5083 136.248 110.576 131.837 119.927 123.648C129.279 115.458 135.242 104.077 136.655 91.7274C138.067 79.3774 134.826 66.9443 127.565 56.8551C120.303 46.7659 109.543 39.7448 97.3837 37.1621L99.8375 25.6094C114.87 28.8023 128.173 37.4827 137.151 49.9561C146.128 62.4295 150.134 77.8006 148.389 93.0691C146.643 108.338 139.27 122.408 127.708 132.533C117.546 141.433 104.788 146.723 91.4137 147.68L86.938 139.229L82.467 147.672C68.3418 146.633 54.9621 140.767 44.6079 131.002C33.4274 120.459 26.5772 106.127 25.3946 90.8043C24.2121 75.4819 28.7819 60.2687 38.2122 48.1342ZM124.57 85.9878C124.57 106.771 107.721 123.62 86.9378 123.62C66.1542 123.62 49.3058 106.771 49.3058 85.9878C49.3058 85.4617 49.3166 84.9382 49.3379 84.4174H65.0801V97.2461C65.0801 109.111 74.6983 118.729 86.563 118.729C98.4277 118.729 108.046 109.111 108.046 97.2461V84.4174L124.538 84.4174C124.559 84.9382 124.57 85.4617 124.57 85.9878Z"
                  fill="url(#paint1_linear_18086_32683)"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M113.548 54.3249C120.605 61.3823 124.57 70.9541 124.57 80.9347H108.046V71.6074C108.046 59.7427 98.4274 50.1245 86.5628 50.1245C74.6981 50.1245 65.0799 59.7427 65.0799 71.6074V80.9347L49.3058 80.9347C49.3058 70.9541 53.2706 61.3823 60.3279 54.3249C67.3853 47.2675 76.9572 43.3027 86.9378 43.3027C96.9184 43.3027 106.49 47.2675 113.548 54.3249Z"
                  fill="white"
                />
              </g>
              <defs>
                <linearGradient
                  id="paint0_linear_18086_32683"
                  x1="86.938"
                  y1="84.5666"
                  x2="86.938"
                  y2="106.991"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="white" />
                  <stop offset="1" stop-color="white" stop-opacity="0.5" />
                </linearGradient>
                <linearGradient
                  id="paint1_linear_18086_32683"
                  x1="87"
                  y1="25.1777"
                  x2="87"
                  y2="147.738"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.485353" stop-color="white" />
                  <stop offset="1" stop-color="white" stop-opacity="0.5" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h2 className="text-2xl font-semibold text-white">Staking</h2>
          <div className="p-3 flex flex-col gap-3 items-center relative">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Enter amount"
              className="w-full placeholder:text-[#FFFFFF] opacity-70 placeholder:underline text-center z-10 bg-transparent
                focus:outline-none min-w-[200px] text-[32px] font-semibold text-[#FF306E] underline focus:border-pink-500"
            />
            <div className="flex items-center text-sm justify-items-center z-10">
              <span className="text-[#AEAEAE]">Balance: </span>
              <span className="text-[#FFFFFF] font-semibold">
                {Number(balance?.formatted || 0).toLocaleString(undefined, {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 3,
                })}{" "}
                Nexora
              </span>
            </div>
            <div className="flex gap-2 z-10">
              {percentageButtons.map((btn, index) => (
                <button
                  key={index}
                  onClick={() => handlePercentageClick(btn.value)}
                  className="px-2 py-1 rounded-full border border-[#FFFFFF] text-[#FFFFFF] hover:bg-pink-50 transition-colors text-sm"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
          <button
            disabled={!isValidAmount}
            onClick={() => {
              if (!address) {
                open();
              }
              if (isValidAmount) {
                setField("amount", inputValue);
                openPopup("stakeDetail");
              }
            }}
            className={`w-full py-3 z-10 rounded-lg text-sm font-medium transition-colors
              ${
                isValidAmount
                  ? "bg-[#1B1B1B] text-white hover:bg-[#1B1B1B]"
                  : "bg-[#EAEAEA] text-[#AEAEAE]"
              }`}
          >
            {!address
              ? "Connect Wallet"
              : !balance?.formatted
              ? "Loading..."
              : Number(balance?.formatted) === 0
              ? "Not enough balance"
              : !isValidAmount
              ? "Enter valid amount"
              : "Stake Now"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StakeSection;
