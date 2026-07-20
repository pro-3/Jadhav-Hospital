"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Sparkles } from "lucide-react";

const AIAssistant = dynamic(() => import("./AIAssistant"), { ssr: false });

export default function AssistantLauncher() {
  const [activated, setActivated] = useState(false);

  if (activated) return <AIAssistant initialOpen />;

  return (
    <button
      type="button"
      aria-label="Open care assistant"
      onClick={() => setActivated(true)}
      className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-sage text-linen shadow-lg shadow-bark/20 hover:bg-sage-deep lg:bottom-8 lg:right-8"
    >
      <Sparkles size={20} />
    </button>
  );
}
