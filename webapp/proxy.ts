import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

export default authkitMiddleware({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/api/email"],
  },
});

export const config = {
  matcher: ["/dashboards/:page*", "/forms/superadmin"],
};
