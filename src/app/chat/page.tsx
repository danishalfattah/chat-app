"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import ChatInterface from "@/components/ChatInterface";
import { isAuthenticated, getCurrentUsername } from "@/lib/auth-client";

export default function ChatPage() {
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    // Check authentication on mount
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, [router]);

  // Get username directly (will be null if not authenticated)
  const username = getCurrentUsername();

  // Callback to refresh chat after clearing
  const handleClearChat = () => {
    setRefreshKey((prev) => prev + 1);
  };

  // If not authenticated or no username, show loading while redirecting
  if (!isAuthenticated() || !username) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center px-0 lg:px-40  h-screen flex-col">
      <Header username={username} onClearChat={handleClearChat} />
      <ChatInterface key={refreshKey} username={username} />
    </div>
  );
}
