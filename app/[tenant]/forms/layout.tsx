"use client";
import { Button } from "@/components/ui/button";
import { useTenant } from "@/hooks/use-tenant";
import { LayoutProps } from "@/types/layouts";
import Link from "next/link";

const Layout = ({ children }: LayoutProps) => {
  const {
    tenant: { domain },
  } = useTenant();

  return (
    <div className="p-4">
      <span className="flex justify-end">
        <Button>
          <Link href={domain}>Back to Home</Link>
        </Button>
      </span>
      {children}
    </div>
  );
};

export default Layout;
