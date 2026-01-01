"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as participants from "./participants";
import * as judges from "./judges";
import * as superadmins from "./superadmins";

type slugs = "participants" | "judges" | "superadmins";

const DASHBOARDS = {
  participants,
  judges,
  superadmins,
} as const;

const QUERIES = {
  participants: api.functions.participants.get,
  judges: api.functions.judges.get,
  superadmins: api.functions.superadmins.get,
} as const;

export const useDashboard = () => {
  const { dashboard } = useParams<{ dashboard: slugs }>();
  const slug = dashboard;

  const data = useQuery(QUERIES[slug]);

  return {
    dashboard: DASHBOARDS[slug],
    data: data ?? [],
  } as const;
};
