"use client";
import { useDashboard } from "../../hooks/use-dashboard";
import { DataTable } from "./datatable";

const Dashboard = () => {
  const {
    dashboard: { columns },
    data,
  } = useDashboard();

  if (data === undefined) return <div>Loading...</div>;

  return <DataTable columns={columns} data={data} />;
};

export default Dashboard;
