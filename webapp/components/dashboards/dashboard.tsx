"use client";
import { useDashboard } from "../../hooks/use-dashboard";
import { DataTable } from "./datatable";

const Dashboard = () => {
  const dashboard = useDashboard();

  if (dashboard.data === undefined) return <div>Loading...</div>;

  return <DataTable dashboard={dashboard} />;
};

export default Dashboard;
