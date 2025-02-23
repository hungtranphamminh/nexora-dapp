import exploreIcon from "@/images/app-store/explore.svg";
import { BarChart2, Code, Grid, Newspaper, Package, Pencil, Ruler, Scissors, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import CategorizedApps from "./categorized-apps";
import FeaturedApps from "./featured-apps";

export default function ExploreAppsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tag = searchParams.get("search");

  const NAVIGATION_ITEMS = [
    { icon: Grid, label: "All" },
    { icon: TrendingUp, label: "Trending" },
    { icon: Pencil, label: "Writing" },
    { icon: Ruler, label: "Featured" },
    { icon: Code, label: "Programming" },
    { icon: Package, label: "Web3" },
    { icon: Scissors, label: "Tools" },
    { icon: Newspaper, label: "News" },
    { icon: BarChart2, label: "Text Analysis" }
  ];

  const handleSelectCategory = (category: string) => {
    router.push(`?type=store&search=${category}`);
  };

  useEffect(() => {
    if (tag && !NAVIGATION_ITEMS.map((item) => item.label).includes(tag)) {
      handleSelectCategory("All");
    }
  }, [tag]);

  return (
    <div className="w-full h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
      {/* Fixed header section */}
      <div className="flex-none px-4 md:px-10 pt-6">
        <h1 className="flex items-center justify-start gap-4 font-semibold text-[32px] leading-normal tracking-[-0.8px] text-[#1b1b1b]">
          <Image src={exploreIcon} alt="Explore" width={32} height={32} />
          <span>Explore</span>
        </h1>
      </div>

      {/* Featured Apps section */}
      <div className="flex-none mt-6">
        <FeaturedApps />
      </div>

      {/* Navigation section */}
      <div className="flex-none w-full mt-6">
        <div className="relative">
          <div className="w-full overflow-x-auto scrollbar-hide">
            <div className="flex items-center justify-center min-w-max px-6 h-12 border-b border-gray-200">
              {NAVIGATION_ITEMS.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleSelectCategory(item.label)}
                  className={`flex items-center gap-2 px-4 h-full whitespace-nowrap ${tag === item.label
                    ? 'text-[#1B1B1B] border-b-2 border-[#1B1B1B]'
                    : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  <item.icon
                    size={20}
                    className={tag === item.label ? 'text-[#1B1B1B]' : 'text-gray-400'}
                  />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content section */}
      <div className="flex-1 overflow-y-auto">
        <div className="pl-10 py-6">
          <CategorizedApps category={tag ?? "All"} />
        </div>
      </div>
    </div>
  );
};