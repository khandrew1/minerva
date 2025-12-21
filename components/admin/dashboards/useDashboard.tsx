import { useParams } from "next/navigation";
import * as participants from "./participants";

type slugs = "participants";

const DASHBOARDS = {
  participants,
};

export const useDashboard = () => {
  const { dashboard } = useParams<{ dashboard: slugs }>();
  return DASHBOARDS[dashboard];
};
