"use client";

import { useParams } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTenant } from "./use-tenant";
import * as participants from "@/components/dashboards/dashboards/participants";
import * as judges from "@/components/dashboards/dashboards/judges";
import * as speakers from "@/components/dashboards/dashboards/speakers";
import * as superadmins from "@/components/dashboards/dashboards/superadmins";
import * as volunteers from "@/components/dashboards/dashboards/volunteers";

type slugs =
  | "participants"
  | "judges"
  | "speakers"
  | "superadmins"
  | "volunteers";

const DASHBOARDS = {
  participants,
  judges,
  speakers,
  superadmins,
  volunteers,
} as const;

const QUERIES = {
  participants: api.participants.get,
  judges: api.judges.get,
  speakers: api.speakers.get,
  superadmins: api.superadmins.get,
  volunteers: api.volunteers.get,
} as const;

const DELETE_MUTATIONS = {
  participants: api.participants.remove,
  judges: api.judges.remove,
  speakers: api.speakers.remove,
  superadmins: api.superadmins.remove,
  volunteers: api.volunteers.remove,
} as const;

const DELETE_MANY_MUTATIONS = {
  participants: api.participants.deleteMany,
  judges: api.judges.deleteMany,
  speakers: api.speakers.deleteMany,
  superadmins: api.superadmins.deleteMany,
  volunteers: api.volunteers.deleteMany,
} as const;

const UPDATE_MUTATIONS = {
  participants: api.participants.update,
  judges: api.judges.update,
  speakers: api.speakers.update,
  superadmins: api.superadmins.update,
  volunteers: api.volunteers.update,
} as const;

const SET_STATUS_MUTATIONS = {
  participants: api.participants.setStatus,
  judges: api.judges.setStatus,
  speakers: api.speakers.setStatus,
  superadmins: api.superadmins.setStatus,
  volunteers: api.volunteers.setStatus,
} as const;

const SET_STATUS_MANY_MUTATIONS = {
  participants: api.participants.setStatusMany,
  judges: api.judges.setStatusMany,
  speakers: api.speakers.setStatusMany,
  superadmins: api.superadmins.setStatusMany,
  volunteers: api.volunteers.setStatusMany,
} as const;

export const useDashboard = () => {
  const { dashboard } = useParams<{ dashboard: slugs }>();
  const { tenant } = useTenant();
  const slug = dashboard;

  const data = useQuery(QUERIES[slug], {
    tenant: tenant.name.toLocaleLowerCase(),
  });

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
