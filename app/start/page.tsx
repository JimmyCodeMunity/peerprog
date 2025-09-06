import { Input } from "@/components/ui/input";
import React from "react";
import { JoinRoomForm } from "../components/JoinRoom";
import { SparklesPreview } from "../components/Spark";

const StartPage = () => {
  return (
    <div className="font-poppins flex items-center flex-col justify-center h-screen">
      <SparklesPreview />
    </div>
  );
};

export default StartPage;
