"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ActivityIcon, ACTIVITY_CONFIG } from "@/components/crm/StatusBadge";

interface Activity {
  id: string;
  type: string;
  content: string;
  createdAt: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  contactId: string;
}

export default function ActivityFeed({ activities, contactId }: ActivityFeedProps) {
  const router = useRouter();
  const [type, setType] = useState("NOTE");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  async function addActivity() {
    if (!content.trim()) return;
    setLoading(true);
    await fetch("/api/crm/activities", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contactId, type, content }),
    });
    setContent("");
    setLoading(false);
    router.refresh();
  }

  return (
    <div>
      {/* Add activity */}
      <div className="rounded-xl border border-white/[0.07] bg-[#0d1627] p-4 mb-4">
        <div className="flex gap-2 mb-3">
          {Object.entries(ACTIVITY_CONFIG).map(([key, cfg]) => (
            <button
              key={key}
              onClick={() => setType(key)}
              className={`flex items-center gap-1.5 h-7 px-3 rounded-lg text-xs font-medium transition-all ${
                type === key
                  ? "bg-violet-600 text-white"
                  : "border border-white/[0.08] text-slate-500 hover:text-white"
              }`}
            >
              {cfg.icon} {cfg.label}
            </button>
          ))}
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={2}
          placeholder="Aktivität eintragen…"
          className="w-full rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/40 resize-none mb-2"
        />
        <button
          onClick={addActivity}
          disabled={loading || !content.trim()}
          className="h-8 px-4 rounded-lg bg-violet-600 text-white text-xs font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity"
        >
          {loading ? "Speichern…" : "Eintragen"}
        </button>
      </div>

      {/* Feed */}
      <div className="space-y-2">
        {activities.length === 0 && (
          <p className="text-xs text-slate-600 text-center py-6">Noch keine Aktivitäten</p>
        )}
        {activities.map((a) => (
          <div key={a.id} className="flex gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-3">
            <span className="text-base mt-0.5"><ActivityIcon type={a.type} /></span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-300 leading-relaxed">{a.content}</p>
              <p className="text-[10px] text-slate-600 mt-1">
                {new Date(a.createdAt).toLocaleDateString("de-DE", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
