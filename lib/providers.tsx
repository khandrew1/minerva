"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { AuthKitProvider } from "@workos-inc/authkit-nextjs/components";
import { ConvexClientProvider } from "./convex-provider";
import { ThemeProvider } from "./theme-provider";

const client = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthKitProvider>
        <ConvexClientProvider>
          <QueryClientProvider client={client}>
            {children}
          </QueryClientProvider>{" "}
        </ConvexClientProvider>
      </AuthKitProvider>
    </ThemeProvider>
  );
}
