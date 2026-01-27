"use client";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

const GET_STATUSES = {
  participant: api.functions.participants.getstatus,
  judge: api.functions.judges.getstatus,
  superadmin: api.functions.superadmins.getstatus,
  volunteer: api.functions.volunteers.getstatus,
} as const;

const Wrapper = ({ form, tenant, user }) => {
  const query = useQuery(GET_STATUSES[form], {
    tenant: tenant.toLowerCase(),
    workos: user.id,
  });

  console.log(tenant.toLowerCase(), user.id, form, query);

  return <div>Wrapper</div>;
};

export default Wrapper;
