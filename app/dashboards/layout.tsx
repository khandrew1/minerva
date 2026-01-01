import { ConvexClientProvider } from "../../lib/convex-provider";
import type { ReactNode } from "react";

const Layout = ({ children }: { children: ReactNode }) => {
  return <ConvexClientProvider>{children}</ConvexClientProvider>;
};

export default Layout;
