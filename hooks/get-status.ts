import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

const GET_STATUSES = {
  participant: api.functions.participants.getstatus,
  judge: api.functions.judges.getstatus,
  superadmin: api.functions.superadmins.getstatus,
  volunteer: api.functions.volunteers.getstatus,
} as const;

export const getStatus = (type, tenant, workos) => {
  const query = useQuery(GET_STATUSES[type], { tenant, workos });

  return query;
};
