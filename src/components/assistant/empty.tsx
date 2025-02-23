import { Button } from "@/components/ui/button";

interface EmptyChatProps {
  onStartNewChat: () => void;
}

export default function EmptyChat({
  onStartNewChat,
}: Readonly<EmptyChatProps>) {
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
          className="bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)]"
          style={{
            boxShadow:
              "0px 7px 10px 0px rgba(255, 48, 110, 0.10), 1px 1px 8px 0px rgba(253, 255, 236, 0.49) inset",
          }}
        >
          Start New Chat
        </Button>
      </div>
    </div>
  );
}
