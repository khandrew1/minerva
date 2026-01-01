"use client";
import { useDashboard } from "./dashboards/useDashboard";
import { DataTable } from "./datatable";

const Dashboard = () => {
  const {
    dashboard: { columns },
    data,
  } = useDashboard();

  if (data === undefined) return <div>Loading...</div>;

  console.log(data);
  return <DataTable columns={columns} data={data} />;
};

export default Dashboard;
