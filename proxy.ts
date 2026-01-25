import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

export default authkitMiddleware({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: [
      "/",
      "/api/email",
      "/:tenant*/forms/judge",
      "/:tenant*/forms/volunteer",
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
