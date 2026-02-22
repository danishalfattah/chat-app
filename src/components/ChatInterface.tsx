"use client";

import { useState, useEffect } from "react";
import MessageList from "@/components/MessageList";
import MessageInput from "@/components/MessageInput";
import { Message } from "@/lib/types";
import { getAuthHeaders } from "@/lib/auth-client";
import { toast } from "sonner";

interface ChatInterfaceProps {
  username: string;
}

export default function ChatInterface({ username }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch messages from API
  const fetchMessages = async () => {
    try {
      const response = await fetch("/api/messages", {
        headers: {
          ...getAuthHeaders(),
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          // Token expired or invalid
          toast.error("Session expired. Please login again.");
          window.location.href = "/login";
          return;
        }
        throw new Error("Failed to fetch messages");
      }

      const data = await response.json();
      setMessages(data.messages);
    } catch (error) {
      console.error("Fetch messages error:", error);
      // Don't show error toast for polling errors (would be annoying)
      // Only log to console
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch on mount
  useEffect(() => {
    fetchMessages();
  }, []);

  // Set up polling every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchMessages();
    }, 3000); // Poll every 3 seconds

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  // Callback for when a message is sent
  const handleMessageSent = () => {
    // Immediately fetch messages after sending
    fetchMessages();
  };

  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <MessageList messages={messages} currentUsername={username} />
      <MessageInput onMessageSent={handleMessageSent} />
    </div>
  );
}
