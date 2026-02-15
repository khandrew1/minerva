import { authkitMiddleware } from "@workos-inc/authkit-nextjs";

export default authkitMiddleware({
  middlewareAuth: {
    enabled: true,
    unauthenticatedPaths: ["/", "/api/email", "/api/email/send"],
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
