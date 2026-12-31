"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";

export default function AuthCallback() {
  const router = useRouter();
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    let active = true;

    async function verify() {
      try {
        const supabase = createClient(
          process.env.NEXT_PUBLIC_SUPABASE_URL!,
          process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          {
            auth: {
              flowType: "implicit",
              persistSession: true,
              autoRefreshToken: true,
              detectSessionInUrl: true,
            },
          },
        );

        // Supabase detects the access_token and refresh_token
        // in the URL fragment and establishes the session.
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!data.session) {
          throw new Error("This verification link is invalid or expired.");
        }

        if (!active) return;

        // Remove authentication tokens from the address bar.
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname,
        );

        setMessage("Email verified! Redirecting...");

        setTimeout(() => {
          if (active) router.replace("/?verified=true");
        }, 1200);
      } catch (error) {
        if (!active) return;

        setMessage(
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );
      }
    }

    verify();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm text-center space-y-4">
        <div className="text-3xl">✳</div>
        <h1 className="text-2xl font-semibold">
          {message.includes("verified") ? "You’re verified." : "One moment."}
        </h1>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </main>
  );
}
