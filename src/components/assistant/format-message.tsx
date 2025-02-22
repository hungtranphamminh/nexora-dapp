import React from "react";
import { marked } from "marked";

interface Token {
  symbol: string;
  name: string;
  price: string;
  token_addr: string;
  change24h: string;
  volume24h: string;
  liquidity: string;
  marketCap: string;
  txnCount24h: string;
  website: string | null;
  icon?: string;
  labels?: string[];
}

interface TokenGrid {
  tokens: Token[];
  metadata: {
    lastUpdate: string;
    totalTokens: number;
  };
}

interface ViewElement {
  type: "token-grid" | "markdown";
  content: any;
  order: number;
}

const TokenCard = ({ token }: { token: Token }) => (
  <div className="bg-white rounded-lg shadow p-4 flex flex-col">
    <div className="flex items-center gap-2 mb-3">
      {token.icon && (
        <img
          src={token.icon}
          alt={token.name}
          className="w-8 h-8 rounded-full"
          onError={(e) => {
            e.currentTarget.src = "/api/placeholder/32/32";
          }}
        />
      )}
      <div>
        <h3 className="font-bold">{token.symbol}</h3>
        <p className="text-sm text-gray-600">{token.name}</p>
        {token.website && (
          <a
            href={token.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-blue-500 hover:text-blue-700"
          >
            Website ↗
          </a>
        )}
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 text-sm">
      <div>
        <p className="text-gray-600">Price</p>
        <p className="font-medium">{token.price}</p>
      </div>
      <div>
        <p className="text-gray-600">24h Change</p>
        <p
          className={
            parseFloat(token.change24h) >= 0 ? "text-green-600" : "text-red-600"
          }
        >
          {token.change24h}
        </p>
      </div>
      <div>
        <p className="text-gray-600">Volume 24h</p>
        <p className="font-medium">{token.volume24h}</p>
      </div>
      <div>
        <p className="text-gray-600">Liquidity</p>
        <p className="font-medium">{token.liquidity}</p>
      </div>
      <div>
        <p className="text-gray-600">Market Cap</p>
        <p className="font-medium">{token.marketCap}</p>
      </div>
      <div>
        <p className="text-gray-600">24h Txns</p>
        <p className="font-medium">{token.txnCount24h}</p>
      </div>
    </div>
    {(token.labels?.length ?? 0) > 0 && (
      <div className="mt-2 flex flex-wrap gap-1">
        {(token.labels ?? []).map((label, i) => (
          <span
            key={i}
            className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
          >
            {label}
          </span>
        ))}
      </div>
    )}
  </div>
);

const Message = ({
  content,
  role,
  createdAt,
}: {
  content: string;
  role: string;
  createdAt: string;
}) => {
  console.log("content", content);

  const parseContent = (content: string): ViewElement[] => {
    const elements: ViewElement[] = [];
    let position = 0;

    // Split content by VIEW tags
    const parts = content.split(
      /(\[VIEW:token-grid\][\s\S]*?\[\/VIEW:token-grid\])/
    );

    parts.forEach((part) => {
      if (part.trim()) {
        if (part.startsWith("[VIEW:token-grid]")) {
          try {
            const gridMatch = part.match(
              /\[VIEW:token-grid\]([\s\S]*?)\[\/VIEW:token-grid\]/
            );
            if (gridMatch) {
              elements.push({
                type: "token-grid",
                content: JSON.parse(gridMatch[1]),
                order: position,
              });
            }
          } catch (error) {
            console.error("Grid parse error:", error);
          }
        } else {
          elements.push({
            type: "markdown",
            content: marked(part),
            order: position,
          });
        }
        position += part.length;
      }
    });

    return elements.sort((a, b) => a.order - b.order);
  };

  const elements = parseContent(content);

  return (
    <div
      className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-[20px] py-3 px-4 ${
          role === "user" ? "bg-[rgba(255,48,110,0.16)]" : "bg-white shadow"
        }`}
      >
        {elements.map((element, index) => (
          <div key={index} className="">
            {element.type === "token-grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {element.content.tokens.map((token: Token, i: number) => (
                  <TokenCard key={`${token.symbol}-${i}`} token={token} />
                ))}
              </div>
            ) : (
              <div
                className=" break-words prose prose-sm max-w-none
      prose-headings:mt-2 prose-headings:mb-1 
      prose-p:my-1 
      prose-ul:my-1 prose-ul:pl-4 
      prose-li:my-0
      prose-strong:font-semibold"
                dangerouslySetInnerHTML={{ __html: element.content }}
              />
            )}
          </div>
        ))}
        <div
          className={`text-xs mt-2 ${
            role === "user" ? "text-white/70" : "text-gray-400"
          }`}
        >
          {/* {new Date(createdAt).toLocaleString()} */}
        </div>
      </div>
    </div>
  );
};

export default Message;
