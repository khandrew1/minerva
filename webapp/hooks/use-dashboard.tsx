"use client";

import { useParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as participants from "../components/dashboards/dashboards/participants";
import * as judges from "../components/dashboards/dashboards/judges";
import * as superadmins from "../components/dashboards/dashboards/superadmins";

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

const DELETE_MUTATIONS = {
  participants: api.functions.participants.remove,
  judges: api.functions.judges.remove,
  superadmins: api.functions.superadmins.remove,
} as const;

const DELETE_MANY_MUTATIONS = {
  participants: api.functions.participants.deleteMany,
  judges: api.functions.judges.deleteMany,
  superadmins: api.functions.superadmins.deleteMany,
} as const;

const UPDATE_MUTATIONS = {
  participants: api.functions.participants.update,
  judges: api.functions.judges.update,
  superadmins: api.functions.superadmins.update,
} as const;

const SET_STATUS_MUTATIONS = {
  participants: api.functions.participants.setStatus,
  judges: api.functions.judges.setStatus,
  superadmins: api.functions.superadmins.setStatus,
} as const;

const SET_STATUS_MANY_MUTATIONS = {
  participants: api.functions.participants.setStatusMany,
  judges: api.functions.judges.setStatusMany,
  superadmins: api.functions.superadmins.setStatusMany,
} as const;

export const useDashboard = () => {
  const { dashboard } = useParams<{ dashboard: slugs }>();
  const slug = dashboard;

  const data = useQuery(QUERIES[slug]);

  const onDelete = useMutation(DELETE_MUTATIONS[slug]);
  const onDeleteMany = useMutation(DELETE_MANY_MUTATIONS[slug]);
  const onUpdate = useMutation(UPDATE_MUTATIONS[slug]);
  const setStatus = useMutation(SET_STATUS_MUTATIONS[slug]);
  const setStatusMany = useMutation(SET_STATUS_MANY_MUTATIONS[slug]);

  return {
    dashboard: DASHBOARDS[slug],
    data: data ?? [],
    onDelete,
    onDeleteMany,
    onUpdate,
    setStatus,
    setStatusMany,
  } as const;
};
