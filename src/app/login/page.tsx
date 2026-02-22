"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { isAuthenticated } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to chat if already authenticated
    if (isAuthenticated()) {
      router.push("/chat");
    }
  }, [router]);

  return <LoginForm />;
}
