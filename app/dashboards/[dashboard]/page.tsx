import { AppSidebar } from "@/components/admin/sidebar";
import { DataTable } from "@/components/admin/datatable";
import { SiteHeader } from "@/components/admin/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { ConvexClientProvider } from "../../../lib/convex-provider";

export default function Page() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <ConvexClientProvider>
        <AppSidebar variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <div className="flex flex-1 flex-col">
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <DataTable />
              </div>
            </div>
          </div>
        </SidebarInset>
      </ConvexClientProvider>
    </SidebarProvider>
  );
}
