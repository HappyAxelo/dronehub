"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { subscribeToNewsletter } from "@/app/actions/public";

type Status = "idle" | "loading" | "done" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("Please enter a valid email address.");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    const res = await subscribeToNewsletter(email);
    if (res.ok) {
      setStatus("done");
      setEmail("");
    } else {
      setErrorMsg(res.error ?? "Something went wrong.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="glass-dark flex items-center gap-2 rounded-full p-2 focus-within:ring-2 focus-within:ring-deepblue-400">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="you@university.edu"
          aria-label="Email address"
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none"
        />
        <motion.button
          type="submit"
          whileTap={{ scale: 0.96 }}
          disabled={status === "loading" || status === "done"}
          className="inline-flex items-center gap-2 rounded-full bg-deepblue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deepblue-500 disabled:opacity-70"
        >
          {status === "done" ? (
            <>
              Subscribed <Check className="h-4 w-4" />
            </>
          ) : status === "loading" ? (
            "Joining…"
          ) : (
            <>
              Subscribe <ArrowRight className="h-4 w-4" />
            </>
          )}
        </motion.button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 pl-4 text-xs text-red-300">{errorMsg}</p>
      )}
      {status === "done" && (
        <p role="status" className="mt-2 pl-4 text-xs text-deepblue-300">
          You&apos;re in. Watch your inbox for the next mission log.
        </p>
      )}
    </form>
  );
}
