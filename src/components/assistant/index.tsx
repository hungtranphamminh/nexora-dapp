import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import UserCredits from "@/components/user-credits";
import messageLoading from "@/gifs/loading-message.gif";
import gif from "@/images/ai.gif";
import dapp from "@/images/dapp.svg";
import eth from "@/images/eth.svg";
import image from "@/images/image.svg";
import send from "@/images/send.svg";
import { triggerToast } from "@/utils/trigger-toast";
import Image from "next/image";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { useAccount } from "wagmi";
import { ChatItem, ChatItemSkeleton } from "./chat-side-bar";
import EmptyChat from "./empty";
import Message from "./format-message";
import sparksIcon from "@/images/assistant/sparks.svg";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  createdAt: string;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}

export default function AiChatComponent() {
  const baseURL =
    process.env.NEXT_PUBLIC_ASSITANT_URL || "http://localhost:3007";

  const [messages, setMessages] = useState<Message[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversation] = useState<string | null>(
    null
  );
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const { address } = useAccount();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isCreatingNewChat, setIsCreatingNewChat] = useState(false);

  const suggestions = [
    {
      value: "What's the price of Ethereum?",
      icon: eth,
    },
    {
      value: "What's trending on Ethereum?",
      icon: dapp,
    },
    {
      value: "What's the current native token balance of my wallet?",
      icon: dapp,
    },
    {
      value: "Top gainers in the last 24h",
      icon: dapp,
    },
    {
      value: "What's the price of Ethereum in the last 24 hours?",
      icon: image,
    },
  ];

  const handleDotsClick = (
    e: MouseEvent<HTMLButtonElement>,
    convId: string
  ) => {
    e.stopPropagation();
    setOpenDropdownId(openDropdownId === convId ? null : convId);
  };

  // Scroll to bottom effect
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fetch conversations on mount
  useEffect(() => {
    if (address) {
      fetchConversations();
    }
  }, [address]);

  // Cleanup event source on unmount
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: { target: any }) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const fetchConversations = async () => {
    if (!address) return;
    try {
      const response = await fetch(`${baseURL}/ai/conversations/${address}`);
      const data = await response.json();
      setConversations(data);

      console.log("conversations are ", data);
    } catch (error) {
      console.error("Error fetching conversations:", error);
    }
  };

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`${baseURL}/ai/messages/${conversationId}`);
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const startNewConversation = async () => {
    if (!address) return;
    try {
      setIsCreatingNewChat(true);
      const response = await fetch(`${baseURL}/ai/conversation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: address }),
      });
      const newConversation = await response.json();
      setCurrentConversation(newConversation.id);
      setMessages([]);

      await fetchConversations();

      // Set a timeout to simulate loading and then fetch conversations
      triggerToast("success", "New chat started successfully");

      setIsCreatingNewChat(false);
      return newConversation.id;
    } catch (error) {
      console.error("Error starting conversation:", error);
      triggerToast("error", "Error starting new chat");
      return null;
    }
  };

  const handleClearConversation = async (conversationId: string) => {
    try {
      await fetch(`${baseURL}/ai/clear/${conversationId}`, {
        method: "POST",
      });
      setMessages([]);
    } catch (error) {
      console.error("Error clearing conversation:", error);
    }
  };

  const handleSetSuggestionInput = (index: number) => {
    switch (index) {
      case 2:
        setInput(suggestions[index].value + " " + address);
        break;
      default:
        setInput(suggestions[index].value);
        break;
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !currentConversation || !address) return;

    const messageTrimmed = input.trim();
    setInput("");
    setIsLoading(true);

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    // Add user message immediately
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: messageTrimmed,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => {
      if (prev.length > 0) return [...prev, userMessage];
      return [userMessage];
    });

    try {
      const url = new URL(`${baseURL}/ai/chat`);
      url.searchParams.append("message", messageTrimmed);
      url.searchParams.append("conversationId", currentConversation);

      eventSourceRef.current = new EventSource(url.toString());
      let assistantMessage = "";

      eventSourceRef.current.onmessage = (event) => {
        try {
          const chunk = event.data;
          if (chunk === "[DONE]") {
            setIsLoading(false);
            eventSourceRef.current?.close();
            fetchConversations();
            return;
          }

          assistantMessage += chunk;
          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage && lastMessage.role === "assistant") {
              lastMessage.content = assistantMessage;
              return [...newMessages];
            } else {
              return [
                ...newMessages,
                {
                  id: Date.now().toString(),
                  role: "assistant",
                  content: assistantMessage,
                  createdAt: new Date().toISOString(),
                },
              ];
            }
          });
        } catch (error) {
          console.error("Error processing message chunk:", error);
        }
      };

      eventSourceRef.current.onerror = (error) => {
        console.error("SSE Error:", error);
        setIsLoading(false);
        eventSourceRef.current?.close();

        if (!assistantMessage) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              role: "assistant",
              content: "Sorry, there was an error processing your message.",
              createdAt: new Date().toISOString(),
            },
          ]);
        }
      };
    } catch (error) {
      console.error("Chat error:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex md:h-full h-[calc(100%_-_80px)] relative">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full z-0">
        {/* Header */}
        <div className="sticky top-0 z-10 md:flex px-4 md:px-10 space-y-4 w-full justify-between bg-transparent py-4 ">
          <div className="bg-white w-full flex items-center justify-between px-4 py-3 rounded-lg">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="font-inter text-2xl font-semibold text-[#1b1b1b] flex items-center gap-4"
              >
                <div
                  className="size-10 flex items-center justify-center rounded-[6px] bg-white"
                  style={{
                    boxShadow: "0px 4px 10px 0px rgba(77, 216, 255, 0.35)",
                  }}
                >
                  <Image src={sparksIcon} alt="gif" width={24} height={24} />
                </div>
                <span>Nexora AI</span>
              </button>
            </div>
            <div className="flex items-center gap-4">
              <UserCredits />
            </div>
          </div>
        </div>

        {/* Messages Area */}
        {currentConversation ? (
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {typeof messages === "object" &&
              messages.length > 0 &&
              messages?.map((message) => (
                <Message
                  key={message.id}
                  content={message.content}
                  role={message.role}
                  createdAt={message.createdAt}
                />
              ))}

            {isLoading && (
              <div className="flex items-center justify-start gap-3">
                <Image
                  className="rounded-full"
                  src={gif}
                  alt="Assistant"
                  width={48}
                  height={48}
                />
                <div className="flex items-center gap-2 bg-white shadow rounded-[20px] px-4 py-2">
                  <Image
                    unoptimized={true}
                    src={messageLoading}
                    alt="loading"
                    height={24}
                  />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        ) : (
          <EmptyChat onStartNewChat={startNewConversation} />
        )}

        {/* Input Area */}
        <div className="w-full">
          {currentConversation && (
            <div className="w-screen md:w-full">
              {/* Suggested prompts */}
              <div className="flex justify-center md:mb-0 mb-2 w-[calc(100%-32px)] md:w-[calc(100%-80px)] md:px-8 px-4">
                <div className="flex w-full overflow-x-auto no-scrollbar md:flex-wrap gap-4">
                  {suggestions.map((suggestion, index) => (
                    <Button
                      key={index}
                      variant={"outline"}
                      className="h-11 max-w-max rounded-lg border border-[#eaeaea] bg-white p-3"
                      onClick={() => handleSetSuggestionInput(index)}
                    >
                      <Image
                        src={suggestion.icon}
                        alt="suggestion"
                        className="text-black"
                        width={20}
                      />
                      <p className="font-inter text-xs font-medium leading-none text-[#1b1b1b]">
                        {suggestion.value}
                      </p>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="p-4 md:p-8">
                {/* Raw message input */}
                <div
                  className={`w-full relative bg-white rounded-2xl ${
                    !currentConversation ? "opacity-50" : ""
                  }`}
                  style={{
                    boxShadow: "0px 11px 16px 0px rgba(0, 0, 0, 0.06)",
                  }}
                >
                  <Textarea
                    placeholder={
                      currentConversation
                        ? "Message Nexora AI"
                        : "Select or start a chat to begin messaging"
                    }
                    className="min-h-[100px] resize-none border-none bg-transparent p-4 font-inter text-base tracking-[-0.32px]"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={!currentConversation}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend(e);
                      }
                    }}
                  />
                  <div className="absolute bottom-4 right-4 flex items-center gap-8">
                    <span
                      className={`text-base font-medium ${
                        input.length > 2000 ? "text-red-500" : "text-[#AEAEAE]"
                      }`}
                    >
                      {input.length}/2000
                    </span>

                    <Button
                      size="icon"
                      className="rounded-[16px]"
                      onClick={handleSend}
                      disabled={
                        !address ||
                        isLoading ||
                        !currentConversation ||
                        input.length > 2000
                      }
                    >
                      {isLoading ? (
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                          />
                        </svg>
                      ) : (
                        <Image src={send} alt="send" width={24} height={24} />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`${
          isSidebarOpen ? "md:w-64 w-full h-full z-10" : "w-0"
        } bg-white transition-all duration-300 overflow-hidden flex md:relative absolute flex-col border-r border-gray-200`}
        style={{
          boxShadow: "4px 0px 32px 0px rgba(174, 174, 174, 0.32) inset",
        }}
      >
        <div className="flex justify-between items-end">
          <h1 className="text-[#1B1B1B] text-2xl font-semibold pt-8 px-3 md:text-center text-start">
            Chat with Nexora AI
          </h1>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="md:hidden text-2xl text-[#1B1B1B] px-4 py-2 border border-[#EAEAEA] rounded-lg mr-4"
          >
            {"☰"}
          </button>
        </div>
        <div className="p-4 md:flex hidden">
          <Button
            onClick={startNewConversation}
            disabled={isCreatingNewChat}
            className={`rounded-[12px] hover:scale-105 duration-300 transition-all ease-in-out
              w-full bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)] ${
                isCreatingNewChat ? "opacity-50 cursor-not-allowed" : ""
              }`}
            style={{
              boxShadow:
                "0px 7px 10px 0px rgba(255, 48, 110, 0.10), 1px 1px 8px 0px rgba(253, 255, 236, 0.49) inset",
            }}
          >
            + New Chat
          </Button>
        </div>
        <button
          onClick={startNewConversation}
          className="md:hidden flex 
          bg-[linear-gradient(153deg,#4DD8FF_0%,#006AFF_83.33%)] absolute top-[85%] right-4 z-20 
          text-white text-2xl justify-center items-center h-14 w-14 rounded-full 
          shadow-[0px_13px_8px_0px_rgba(211,130,152,0.22),0px_6px_6px_0px_rgba(211,130,152,0.38),0px_1px_3px_0px_rgba(211,130,152,0.44)]"
        >
          +
        </button>
        <div className="flex-1 overflow-y-auto px-3 md:mt-0 mt-4 relative">
          <div className="flex-1 overflow-y-auto">
            <div className="flex-1 overflow-y-auto">
              {isCreatingNewChat && <ChatItemSkeleton />}
              {[...conversations].reverse().map((conv) => (
                <ChatItem
                  key={conv.id}
                  conversation={conv}
                  isActive={currentConversation === conv.id}
                  onSelect={(id) => {
                    setCurrentConversation(id);
                    fetchMessages(id);
                  }}
                  openDropdownId={openDropdownId}
                  onDotsClick={handleDotsClick}
                  dropdownRef={dropdownRef}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
