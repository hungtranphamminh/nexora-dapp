import axiosClient from "./axios-client";

type GetAuthUrlResponse = {
  url: string;
};
const getBaseUrl = () => {
  return process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
};

const callbackUrl = `${getBaseUrl()}/callback`;
// const callbackUrl = `https://love-ai-be-production.up.railway.app/api/agents/clients/twitter/callback/`;

export function getAuthUrl(address: string) {
  return axiosClient.get<GetAuthUrlResponse>(
    "/api/agents/clients/twitter/get-auth-url",
    { params: { address, callbackUrl } }
  );
}

type XCallbackResponse = {
  username: string;
  userId: string;
};
export function xCallback(oauth_token: string, oauth_verifier: string) {
  return axiosClient.post<XCallbackResponse>(
    "/api/agents/clients/twitter/callback",
    {
      oauth_token,
      oauth_verifier,
    }
  );
}

type CreateAgentRequest = {
  userId: string;
  name: string;
  bio: string[];
  lore: string[];
  topics: string[];
  style: {
    all: string[];
    chat: string[];
    post: string[];
  };
  postExamples: string[];
  messageExamples: MessageExample[];
  adjectives: string[];
  knowledge: string[];
};

type MessageExample = {
  userAsk: string;
  agentResponse: string;
};

export function createAgent(address: string, request: CreateAgentRequest) {
  return axiosClient.post<XCallbackResponse>("/api/agents/agents", request, {
    headers: {
      "wallet-address": address,
    },
  });
}

export function getMyAgents(address: string) {
  return axiosClient.get(`/api/agents/agents/my-agent/${address}`);
}

export function getAgentById(id: string) {
  return axiosClient.get(`/api/agents/agents/detail/${id}`);
}
