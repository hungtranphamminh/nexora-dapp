// components/empty-chat.tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";
import appImage from "@/images/app-image.png";

interface EmptyChatProps {
  onStartNewChat: () => void;
}

export function EmptyChat({ onStartNewChat }: EmptyChatProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-4">
      <div className="max-w-md space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">
          No chat selected
        </h3>
        <p className="text-gray-600">
          Start a new chat or select a previous conversation to begin
        </p>
        <Button
          onClick={onStartNewChat}
          className="bg-[linear-gradient(96deg,#FFDBAD_9.5%,#FF306E_98.71%)]"
        >
          Start New Chat
        </Button>
      </div>
    </div>
  );
}
