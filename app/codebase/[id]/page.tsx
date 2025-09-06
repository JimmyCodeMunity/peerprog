import Editor from "@/app/components/Editor";
import TopBar from "@/app/components/Topbar";
import { div } from "motion/react-client";
import React from "react";

type CodebaseProps = {
  params: Promise<{ id: string }>;
};

const page = async ({ params }: CodebaseProps) => {
  const { id } = await params;
  return (
    <div className="w-full min-h-screen">
      <TopBar roomId={id} />
      <Editor roomId={id} />
    </div>
  );
};

export default page;
