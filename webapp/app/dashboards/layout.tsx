import { ConvexClientProvider } from "../../lib/convex-provider";
import type { ReactNode } from "react";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <AuthKitProvider>
      <ConvexClientProvider>{children}</ConvexClientProvider>
    </AuthKitProvider>
  );
};

export default Layout;
