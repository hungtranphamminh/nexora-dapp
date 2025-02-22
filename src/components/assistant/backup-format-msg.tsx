import React from "react";

interface Token {
  symbol: string;
  name: string;
  price: string;
  change24h: string;
  volume24h: string;
  liquidity: string;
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
            token.change24h.startsWith("+") ? "text-green-600" : "text-red-600"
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
  console.log("Message content:", content);

  const parseContent = (content: string) => {
    try {
      const viewMatch = content.match(
        /\[VIEW:token-grid\]([\s\S]*?)\[\/VIEW:token-grid\]/
      );
      if (!viewMatch) return { text: content, grid: null };

      const gridData = viewMatch[1];
      // .replace(/'/g, '"')
      // .replace(/\s*(\w+):\s*/g, '"$1":')
      // .replace(/,\s*[}\]]/g, "$&".charAt(0));

      console.log("Grid data:", gridData);

      console.log("parsed grid data:", JSON.parse(gridData));

      const parsedGrid = JSON.parse(gridData) as TokenGrid;
      const remainingText = content
        .replace(/\[VIEW:token-grid\][\s\S]*?\[\/VIEW:token-grid\]/, "")
        .trim();

      return { text: remainingText, grid: parsedGrid };
    } catch (error) {
      console.error("Parse error:", error);
      return { text: content, grid: null };
    }
  };

  const { text, grid } = parseContent(content);

  return (
    <div
      className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] rounded-[20px] p-4 ${
          role === "user"
            ? "bg-gradient-to-r from-[#6767FF] to-[#F06DFF] text-white"
            : "bg-white shadow"
        }`}
      >
        {grid && (
          <div className="mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {grid.tokens.map((token, i) => (
                <TokenCard key={`${token.symbol}-${i}`} token={token} />
              ))}
            </div>
            <div className="text-sm text-gray-500 mt-2">
              Last updated:{" "}
              {new Date(grid.metadata.lastUpdate).toLocaleString()}
              {` • Total tokens: ${grid.metadata.totalTokens.toLocaleString()}`}
            </div>
          </div>
        )}
        {text && <div className="whitespace-pre-wrap break-words">{text}</div>}
        <div
          className={`text-xs mt-2 ${
            role === "user" ? "text-white/70" : "text-gray-400"
          }`}
        >
          {new Date(createdAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default Message;
