import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

export default authkitMiddleware({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: [
      "/",
      "/api/email",
      "/designverse/forms/judge",
      "/designverse/forms/participant",
    ],
  },
});

export const config = {
  matcher: [
    "/",
    "/:tenant*/dashboards/:page*",
    "/:tenant*/forms/:page*",
    "/api/:route*",
  ],
};
