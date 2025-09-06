"use client";
import { SparklesCore } from "@/components/ui/sparkles";
import React from "react";
import { JoinRoomForm } from "./JoinRoom";

export function SparklesPreview() {
  return (
    <div className="h-screen relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
      <div className="z-100 w-full flex flex-row items-center justify-center">
        <JoinRoomForm />
      </div>
    </div>
  );
}
