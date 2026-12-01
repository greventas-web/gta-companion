"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { authHeader, fetchProStatus, setProHint } from "@/lib/pro/client";
import { LAST_SYNC_KEY, SYNC_EVENT } from "@/lib/pro/config";
import { mergeMarks, type Marks } from "@/lib/pro/marks";
import { readLocalMarks, TRACK_EVENT, writeLocalMarks } from "@/lib/pro/tracker";

const PUSH_DELAY_MS = 3000;

function sameMarks(a: Marks, b: Marks): boolean {
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every((key) => b[key] && b[key][0] === a[key][0] && b[key][1] === a[key][1]);
}

/**
 * Site-wide Pro plumbing: confirms Pro with the server, keeps the ads flag
 * on <html>, and syncs tracked marks for Pro accounts. Renders nothing.
 */
export default function ProRuntime() {
  const { user, loading } = useAuth();
  const [pro, setPro] = useState(false);
  const applying = useRef(false);

  useEffect(() => {
    if (loading) return;
    let cancelled = false;
    if (!user) {
      setProHint(false);
      Promise.resolve().then(() => {
        if (!cancelled) setPro(false);
      });
      return () => {
        cancelled = true;
      };
    }
    fetchProStatus(user)
      .then((status) => {
        if (!cancelled) setPro(status.pro);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [loading, user]);

  useEffect(() => {
    if (!user || !pro) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let stopped = false;

    const apply = (marks: Marks) => {
      if (sameMarks(marks, readLocalMarks())) return;
      applying.current = true;
      try {
        writeLocalMarks(marks);
      } finally {
        applying.current = false;
      }
    };

    const stamp = () => {
      try {
        localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
      } catch {
        /* storage blocked */
      }
      window.dispatchEvent(new Event(SYNC_EVENT));
    };

    const push = async () => {
      const response = await fetch("/api/pro/sync", {
        method: "PUT",
        headers: { ...(await authHeader(user)), "Content-Type": "application/json" },
        body: JSON.stringify({ marks: readLocalMarks() }),
      });
      if (!response.ok || stopped) return;
      const body = (await response.json()) as { marks?: Marks };
      if (body.marks) apply(body.marks);
      stamp();
    };

    const pull = async () => {
      const response = await fetch("/api/pro/sync", { headers: await authHeader(user), cache: "no-store" });
      if (!response.ok || stopped) return;
      const body = (await response.json()) as { marks?: Marks };
      const local = readLocalMarks();
      const merged = mergeMarks(body.marks ?? {}, local);
      apply(merged);
      if (!sameMarks(merged, body.marks ?? {})) await push();
      else stamp();
    };

    const onChange = () => {
      if (applying.current) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        push().catch(() => undefined);
      }, PUSH_DELAY_MS);
    };

    const onVisible = () => {
      if (document.visibilityState === "visible") pull().catch(() => undefined);
    };

    pull().catch(() => undefined);
    window.addEventListener(TRACK_EVENT, onChange);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
      window.removeEventListener(TRACK_EVENT, onChange);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [pro, user]);

  return null;
}
