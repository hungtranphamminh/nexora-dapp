/* eslint-disable react-hooks/rules-of-hooks */
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import messageLoading from "@/gifs/loading-message.gif";
import appImage from "@/images/app-image.png";
import arrowLeft from "@/images/arrow-left.svg";
import chatMessageCopy from "@/images/chat-message-copy.svg";
import send from "@/images/send.svg";
import { getStreamResponse, messagesForChat8 } from "@/services/claude";
import { getDappById, updateDappById } from "@/services/dapp";
import { ChatMessage } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import UserCredits from "../user-credits";

export default function Chat() {
  const app = {
    name: "Bot Assistant",
    image: appImage,
    description: "A GPT specialized in Blockchain.",
  };
  const router = useRouter();
  const dappId = useSearchParams().get("chatId");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]); // Store streamed text
  const [isLoading, setIsLoading] = useState(false); // Show loading indicator
  const [appData, setAppData] = useState<any>(app);

  const og = useSearchParams().get("og");

  if (!dappId) {
    return <div>wrong id</div>;
  }

  useEffect(() => {
    getDappById(dappId).then((response) => {
      if (response.status === 200) {
        const data = response.data;
        setAppData({
          name: data.title || "Bot Assistant",
          image: data.logo || appImage,
          description: data.description || "A GPT specialized in Blockchain.",
        });
        setMessages(data.content || []);
      }
    });

    if (dappId === "8") {
      setMessages(messagesForChat8);
      getStreamResponse(messagesForChat8).then((response) => {
        if (response.status === 201) {
          const data = response.data;
          const newMessages: ChatMessage[] = [
            ...messagesForChat8,
            ...data.content.map<ChatMessage>((item) => ({
              role: "assistant",
              content: item.text,
            })),
          ];
          updateDappById(dappId!, {
            content: newMessages,
          });
          streamMessage(data.content[0].text, () => {
            setMessages(newMessages);
          });
        }
      });
    }
  }, []);

  const [streamingMessage, setStreamingMessage] = useState<string>("");

  function handleSend() {
    setIsLoading(true);
    setMessages((messages) => [...messages, { role: "user", content: input }]);
    getStreamResponse([...messages, { role: "user", content: input }]).then(
      (response) => {
        if (response.status === 201) {
          const data = response.data;
          const newMessages: ChatMessage[] = [
            ...messages,
            { role: "user", content: input },
            ...data.content.map<ChatMessage>((item) => ({
              role: "assistant",
              content: item.text,
            })),
          ];
          updateDappById(dappId!, {
            content: newMessages,
          });
          setIsLoading(false);
          streamMessage(data.content[0].text, () => {
            setMessages(newMessages);
          });
        }
      }
    );
    setInput("");
  }

  function streamMessage(message: string, callback: () => void) {
    const chunks = message.split(" ");
    for (let i = 0; i < chunks.length + 1; i++) {
      if (i === chunks.length) {
        setTimeout(() => {
          setStreamingMessage("");
          callback();
        }, 100 * i);
      } else {
        setTimeout(() => {
          setStreamingMessage((prevMessage) => prevMessage + " " + chunks[i]);
        }, 100 * i);
      }
    }
  }

  const handleKeyDown = (e: {
    key: string;
    shiftKey: any;
    preventDefault: () => void;
  }) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent default to avoid new line
      handleSend();
    }
  };

  return (
    <div className="relative flex h-full flex-col md:py-0 py-6">
      {/* Header */}
      <div className="flex sticky px-4 md:px-10 top-0 items-center w-full justify-between">
        <div className="w-full flex items-center justify-between bg-white px-4 py-3 rounded-lg">
          <div className="flex items-center justify-start gap-1">
            <Image
              src={arrowLeft}
              alt="arrow left"
              width={24}
              className="hover:cursor-pointer"
              onClick={() => {
                if (og) {
                  router.push("?type=store");
                } else {
                  router.push("?type=my-apps");
                }
              }}
            />
            <div className="flex items-center gap-[13px]">
              <div className="font-inter text-2xl font-semibold text-[#1b1b1b]">
                {appData.name}
              </div>
            </div>
          </div>
          <UserCredits />
        </div>
      </div>

      {/* Main chat content */}
      <div
        className={`flex relative h-[calc(100%-200px)] py-8 flex-col px-4 md:px-10 focus-visible:outline-0 overflow-auto ${
          messages.length == 2 ? "justify-center items-center" : ""
        }`}
      >
        <div className="relative flex flex-col gap-4 ">
          <div className="relative inline-flex flex-col items-center justify-center gap-4">
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="font-inter text-4xl font-semibold text-[#1b1b1b] text-center">
                {appData.name}
              </div>
            </div>
            <div className="max-w-[518px] text-center font-inter text-lg font-normal text-[#666666]">
              {appData.description}
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {messages.length > 2 &&
              messages.slice(2).map((message) => {
                return message.role === "user" ? (
                  <div className="flex w-full justify-end">
                    <div className="inline-flex max-w-[344px] md:max-w-[551px] flex-col items-start justify-center gap-1 rounded-[20px] bg-white px-4 py-3 shadow">
                      <div className="self-stretch font-inter text-base font-normal leading-normal text-[#232631]">
                        {message.content}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="inline-flex w-full items-start justify-start gap-3">
                    <Image
                      className="rounded-[192px]"
                      alt="app logo"
                      src={app.image}
                      width={48}
                    />
                    <div className="flex shrink grow basis-0 flex-col items-start justify-center gap-1 rounded-bl-xl rounded-br-xl rounded-tl rounded-tr-xl pt-3">
                      <p className="self-stretch whitespace-pre-line font-inter text-base font-normal leading-normal text-[#232631]">
                        {message.content}
                      </p>
                      <div
                        className="inline-flex items-center justify-start gap-2.5 p-1 hover:cursor-pointer"
                        onClick={() => {
                          navigator.clipboard.writeText(message.content);
                        }}
                      >
                        <Image
                          className="rounded-xl"
                          alt="image"
                          src={chatMessageCopy}
                          width={20}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            {/* Streaming response, will disappear when finish loading */}
            {(isLoading || streamingMessage !== "") && messages.length > 2 && (
              <div className="inline-flex w-full items-start justify-start gap-3">
                <Image
                  className="rounded-[192px]"
                  alt="app logo"
                  src={app.image}
                  width={48}
                />
                <div className="flex shrink grow basis-0 flex-col items-start justify-center gap-1 rounded-bl-xl rounded-br-xl rounded-tl rounded-tr-xl pt-3">
                  {isLoading ? (
                    <Image
                      unoptimized={true}
                      src={messageLoading}
                      alt="loading"
                      height={48}
                    />
                  ) : (
                    <div>
                      <p className="self-stretch whitespace-pre-line font-inter text-base font-normal leading-normal text-[#232631]">
                        {streamingMessage}
                      </p>
                      <div className="inline-flex items-center justify-start gap-2.5 p-1 hover:cursor-pointer">
                        <Image
                          className="rounded-xl"
                          alt="image"
                          src={chatMessageCopy}
                          width={20}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Input area */}
      <div className="absolute md:bottom-6 bottom-[80px] left-1/2 -translate-x-1/2 w-[calc(100%-32px)] md:w-[calc(100%-80px)] h-[112px] rounded-3xl p-0.5">
        <div
          className="relative rounded-[22px] bg-white p-0"
          style={{
            boxShadow: "0px 11px 16px 0px rgba(0, 0, 0, 0.06)",
          }}
        >
          <Textarea
            placeholder={
              dappId === "8"
                ? "Input a valid ETH or SOL address to view tracker on Bubble maps."
                : "Try something like: 'A futuristic city at sunset, filled with flying cars and neon lights, in a cyberpunk style.'"
            }
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="relative inline-flex min-h-[101px] resize-none appearance-none items-start justify-start gap-4 border-none bg-transparent p-6 pr-12 font-inter text-base font-normal leading-normal placeholder-[#aeaeae]"
          />
          <Button
            size={"icon"}
            className="absolute bottom-4 right-4 rounded-[16px] hover:cursor-pointer"
            onClick={handleSend}
          >
            <Image src={send} alt="send" width={24} />
          </Button>
        </div>
      </div>
    </div>
  );
}
