"use client";

import designverse from "@/tenants/designverse/designverse.json";
import { useParams } from "next/navigation";
import ParticiantHeader from "@/tenants/designverse/descriptions/participants.mdx";
import JudgeHeader from "@/tenants/designverse/descriptions/judges.mdx";
import SpeakerHeader from "@/tenants/designverse/descriptions/speakers.mdx";
import SuperadminHeader from "@/tenants/designverse/descriptions/superadmins.mdx";
import VolunteerHeader from "@/tenants/designverse/descriptions/volunteers.mdx";

type tenants = "designverse";

export const useTenant = () => {
  const { tenant } = useParams<{ tenant: tenants }>();
  const slug = tenant;

  const tenants = {
    designverse,
  };

  const headers = {
    designverse: {
      participant: ParticiantHeader,
      judge: JudgeHeader,
      speaker: SpeakerHeader,
      superadmin: SuperadminHeader,
      volunteer: VolunteerHeader,
    },
  };

  return { headers: headers[slug], tenant: tenants[slug], name: slug } as const;
};
