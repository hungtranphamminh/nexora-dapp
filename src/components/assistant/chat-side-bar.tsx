import { Button } from "@/components/ui/button";
import Image from "next/image";
import thrredots from "@/images/dots3.svg";
import bin from "@/images/bin.svg";
import { useRef } from "react";

// Chat Item Skeleton Component
const ChatItemSkeleton = () => (
  <div className="py-2 px-3 rounded-lg animate-pulse">
    <div className="w-full items-center flex justify-between">
      <div className="h-5 bg-gray-200 rounded w-3/4"></div>
      <div className="h-5 w-5 bg-gray-200 rounded"></div>
    </div>
    <div className="h-4 bg-gray-200 rounded w-1/2 mt-2"></div>
  </div>
);

// Chat Item Component
interface ChatItemProps {
  conversation: {
    id: string;
    title: string;
    messages: { content: string }[];
  };
  isActive: boolean;
  onSelect: (id: string) => void;
  openDropdownId: string | null;
  onDotsClick: (e: React.MouseEvent<HTMLButtonElement>, id: string) => void;
  dropdownRef: React.RefObject<HTMLDivElement>;
}

const ChatItem: React.FC<ChatItemProps> = ({
  conversation,
  isActive,
  onSelect,
  openDropdownId,
  onDotsClick,
  dropdownRef,
}) => (
  <div
    onClick={() => onSelect(conversation.id)}
    className={`py-2 px-3 rounded-xl cursor-pointer hover:bg-[rgba(6,132,249,0.05)] ${
      isActive
        ? "bg-[rgba(6,132,249,0.05)] border-[rgba(6,132,249,0.16)]"
        : "border-[#EAEAEA]"
    }
     border my-3
    `}
  >
    <div className="w-full items-center flex justify-between">
      <h3 className="text-sm font-semibold truncate tracking-[-0.14px] text-[#1B1B1B]">
        {conversation.title}
      </h3>
      <div ref={dropdownRef} className="relative">
        <button onClick={(e) => onDotsClick(e, conversation.id)}>
          <Image
            src={thrredots}
            alt="dots"
            width={20}
            height={20}
            className="hover:opacity-70"
          />
        </button>
        {openDropdownId === conversation.id && (
          <div className="absolute right-0 mt-0 w-[120px] bg-white rounded-md shadow-lg z-50 border border-[#EAEAEA]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                // handleClearConversation(conversation.id);
              }}
              className="w-full px-3 py-2 text-xs font-semibold line-clamp-1 text-nowrap text-[#FB3748] hover:bg-gray-100 flex items-center gap-2 rounded-md"
            >
              <Image src={bin} alt="bin" width={20} height={20} />
              Delete Chat
            </button>
          </div>
        )}
      </div>
    </div>
    {conversation.messages[0] && (
      <p className="text-xs text-gray-500 truncate">
        {conversation.messages[0].content}
      </p>
    )}
  </div>
);

export { ChatItemSkeleton, ChatItem };
