"use client";
import { Button } from "@/components/ui/button";
import React, { useMemo, useState } from "react";

export default function TopBar({ roomId }: { roomId: string }) {
  const [copied, setCopied] = useState(false);
  const url = useMemo(() => window.location.href, []);

  const copy = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="bg-black h-16 w-full sm:px-16 px-6 text-white flex flex-row items-center justify-between">
      <div className="text-2xl text-lime-500">Codeshare</div>

      {roomId && (
        <div className="room">
          {/* <span className="badge">Room: {roomId}</span> */}
          <Button onClick={copy}>{copied ? "Copied!" : "Copy Link"}</Button>
        </div>
      )}
    </div>
  );
}
