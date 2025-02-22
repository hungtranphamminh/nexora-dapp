"use client";
import { xCallback } from "@/services/agent";
import { useXAccount } from "@/store/use-x-account";
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from "react";
export default function CallbackPage() {
  const searchParams = useSearchParams();

  const oauthToken = searchParams.get("oauth_token");
  const oauthVerifier = searchParams.get("oauth_verifier");
  const xAccountStore = useXAccount();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (oauthToken && oauthVerifier) {
      xCallback(oauthToken as string, oauthVerifier as string).then((res) => {
        if (res.status === 201) {
          xAccountStore.update(res.data.userId, res.data.username);
          setDone(true);
        }
      });
    }
  }, []);
  // if done then remove tab
  if (done) {
    window.close();
  }
  return <div></div>;
}