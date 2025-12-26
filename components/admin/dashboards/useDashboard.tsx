import { useParams } from "next/navigation";
import * as participants from "./participants";
import * as judges from "./judges";
import * as admins from "./admins";
import * as superadmins from "./superadmins";
import participantsMock from "@/app/__mock__/participants.json";
import adminsMock from "@/app/__mock__/admins.json";
import judgesMock from "@/app/__mock__/judges.json";
import superadminsMock from "@/app/__mock__/superadmins.json";

type slugs = "participants" | "judges" | "admins" | "superadmins";

const DASHBOARDS = {
  participants,
  judges,
  admins,
  superadmins,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DATASETS: Record<slugs, any> = {
  participants: participantsMock,
  judges: judgesMock,
  admins: adminsMock,
  superadmins: superadminsMock,
};

export const useDashboard = () => {
  const { dashboard } = useParams<{ dashboard: slugs }>();

  const slug: slugs = dashboard as slugs;

  return { dashboard: DASHBOARDS[slug], data: DATASETS[slug] };
};
