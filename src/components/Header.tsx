"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { removeToken } from "@/lib/auth-client";
import { LogOut, MessageSquare, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface HeaderProps {
  username: string;
  onClearChat?: () => void;
}

export default function Header({ username, onClearChat }: HeaderProps) {
  const router = useRouter();

  const handleClearChat = async () => {
    if (
      !confirm(
        "Are you sure you want to clear all messages? This cannot be undone.",
      )
    ) {
      return;
    }

    try {
      const response = await fetch("/api/messages/clear", {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to clear messages");
      }

      const data = await response.json();
      toast.success(data.message || "All messages cleared!");

      // Notify parent to refresh
      if (onClearChat) {
        onClearChat();
      }
    } catch (error) {
      console.error("Clear chat error:", error);
      toast.error("Failed to clear messages");
    }
  };

  const handleLogout = async () => {
    try {
      // Call logout API (optional, since JWT is stateless)
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error("Logout API error:", error);
      // Continue with client-side logout even if API fails
    } finally {
      // Remove token from localStorage
      removeToken();
      // Redirect to login page
      router.push("/login");
    }
  };

  return (
    <header className="border-b bg-background">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold">Group Chat</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Logged in as:</span>
            <span className="font-semibold">{username}</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleClearChat}
            className="gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Clear Chat
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="gap-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
