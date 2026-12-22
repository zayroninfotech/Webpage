import { useEffect, useState, useCallback } from "react";
import type { Site } from "@/lib/types";
import { api } from "@/lib/api";
export function useSite() {
  const [site, set] = useState<Site>({ company: {}, news: [], projects: [] });
  const [err, say] = useState("");
  const refresh = useCallback(async () => {
    set(await api<Site>("site"));
    say("");
  }, []);
  useEffect(() => {
    refresh().catch(() =>
      say("Could not load published content. Please refresh."),
    );
  }, [refresh]);
  return { site, err, refresh };
}
