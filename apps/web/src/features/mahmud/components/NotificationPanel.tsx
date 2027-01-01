"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Bell, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface NotificationRow {
  id: string;
  type: string;
  title: string;
  body: string;
  readAt: string | null;
  createdAt: string;
}

/**
 * H-07: Notification drawer/list that polls every 30s ONLY when tab is visible.
 */
export function NotificationPanel({ compact = false }: { compact?: boolean }) {
  const { locale } = useLanguage();
  const [items, setItems] = useState<NotificationRow[]>([]);
  const [open, setOpen] = useState(false);
  const [unauth, setUnauth] = useState(false);

  const load = useCallback(async () => {
    if (typeof document !== "undefined" && document.hidden) return;
    try {
      const res = await fetch("/api/notifications", { cache: "no-store" });
      if (res.status === 401) {
        setUnauth(true);
        return;
      }
      if (!res.ok) return;
      const data = (await res.json()) as { notifications?: NotificationRow[] };
      setUnauth(false);
      setItems(data.notifications ?? []);
    } catch {
      // ignore transient network errors
    }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 30_000);
    const onVisibility = () => {
      if (!document.hidden) load();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [load]);

  const unreadCount = items.filter((i) => !i.readAt).length;

  const markRead = async (id: string) => {
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, readAt: new Date().toISOString() } : row
          )
        );
      }
    } catch {
      // noop
    }
  };

  const markAllRead = async () => {
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ markAll: true }),
      });
      if (res.ok) {
        const nowIso = new Date().toISOString();
        setItems((prev) =>
          prev.map((row) => (row.readAt ? row : { ...row, readAt: nowIso }))
        );
      }
    } catch {
      // noop
    }
  };

  if (unauth) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={locale === "en" ? "Notifications" : "নোটিফিকেশন"}
        className={
          compact
            ? "relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            : "inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
        }
      >
        <Bell className={compact ? "h-4 w-4" : "h-3.5 w-3.5 text-teal-brand"} />
        {!compact && (
          <span>{locale === "en" ? "Notifications" : "নোটিফিকেশন"}</span>
        )}
        {unreadCount > 0 &&
          (compact ? (
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-brand ring-2 ring-surface" />
          ) : (
            <span className="rounded-full bg-emerald-brand px-1.5 py-0.5 text-[10px] text-white tabular-nums">
              {unreadCount}
            </span>
          ))}
      </button>

      {open && (
        <div className="absolute right-0 z-30 mt-2 w-80 overflow-hidden rounded-xl border border-line bg-surface shadow-lg">
          <div className="flex items-center justify-between border-b border-line px-3.5 py-2.5 text-xs">
            <span className="font-bold text-ink">
              {locale === "en" ? "Recent alerts" : "সাম্প্রতিক নোটিশ"}
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="font-semibold text-emerald-brand hover:underline cursor-pointer"
              >
                {locale === "en" ? "Mark all read" : "সব পড়া হয়েছে"}
              </button>
            )}
          </div>
          {items.length === 0 ? (
            <p className="p-4 text-xs text-ink-muted">
              {locale === "en" ? "No notifications yet." : "কোনো নোটিফিকেশন নেই।"}
            </p>
          ) : (
            <ul className="max-h-72 divide-y divide-line overflow-y-auto">
              {items.map((row) => (
                <li
                  key={row.id}
                  className={`p-3 text-xs ${row.readAt ? "bg-surface" : "bg-emerald-soft/40"}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-semibold text-ink">{row.title}</span>
                    {!row.readAt && (
                      <button
                        type="button"
                        onClick={() => markRead(row.id)}
                        className="text-emerald-brand hover:text-emerald-dark cursor-pointer"
                        aria-label="Mark read"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-ink-secondary">{row.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
