# PostHog post-wizard report

The wizard has completed a deep integration of your Rosehack 2026 hackathon registration project. PostHog has been configured with the `instrumentation-client.ts` approach for Next.js 16.1.0, which provides automatic pageview tracking, session replay, and exception capture. A reverse proxy has been set up through Next.js rewrites to improve tracking reliability and avoid ad blockers.

Key integration features include:

- **User identification**: Users are automatically identified by email when they submit registration forms (participants, judges, superadmins)
- **Form analytics**: All form submissions are tracked with detailed properties including school, major, organization, and opt-in preferences
- **Error tracking**: Form validation errors and exceptions are captured for debugging
- **Admin activity tracking**: Dashboard interactions including participant views, deletions, row selections, and column customizations
- **Session management**: User logout triggers `posthog.reset()` to properly end sessions

## Events Instrumented

| Event Name                           | Description                                                                              | File                                                |
| ------------------------------------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------- |
| `participant_registration_submitted` | Fired when a hackathon participant successfully submits their registration form          | `hooks/use-fields.tsx`                              |
| `judge_application_submitted`        | Fired when a judge successfully submits their application form                           | `hooks/use-fields.tsx`                              |
| `superadmin_registration_submitted`  | Fired when a superadmin successfully submits their registration form                     | `hooks/use-fields.tsx`                              |
| `form_validation_error`              | Fired when a form submission fails validation, capturing form type and field errors      | `components/forms/fields.tsx`                       |
| `dashboard_participant_viewed`       | Fired when an admin opens the participant details drawer to view participant information | `components/dashboards/dashboards/participants.tsx` |
| `dashboard_participant_deleted`      | Fired when an admin deletes a participant from the dashboard                             | `components/dashboards/dashboards/participants.tsx` |
| `dashboard_rows_selected`            | Fired when admin selects multiple rows in a dashboard table for bulk actions             | `components/dashboards/datatable.tsx`               |
| `dashboard_columns_customized`       | Fired when admin customizes visible columns in the dashboard table                       | `components/dashboards/datatable.tsx`               |
| `sidebar_navigation_clicked`         | Fired when user clicks on a navigation item in the sidebar                               | `components/dashboards/sidebar/primary.tsx`         |
| `user_logout_clicked`                | Fired when a user clicks the logout button in the sidebar                                | `components/dashboards/sidebar/user.tsx`            |

## Files Created/Modified

| File                                                | Action   | Purpose                                                |
| --------------------------------------------------- | -------- | ------------------------------------------------------ |
| `.env`                                              | Created  | PostHog environment variables                          |
| `instrumentation-client.ts`                         | Created  | Client-side PostHog initialization                     |
| `next.config.ts`                                    | Modified | Added reverse proxy rewrites for PostHog               |
| `hooks/use-fields.tsx`                              | Modified | Added form submission tracking and user identification |
| `components/forms/fields.tsx`                       | Modified | Added validation error tracking                        |
| `components/dashboards/dashboards/participants.tsx` | Modified | Added participant view/delete tracking                 |
| `components/dashboards/datatable.tsx`               | Modified | Added row selection and column customization tracking  |
| `components/dashboards/sidebar/primary.tsx`         | Modified | Added navigation click tracking                        |
| `components/dashboards/sidebar/user.tsx`            | Modified | Added logout tracking with session reset               |
| `components/dashboards/sidebar/index.tsx`           | Modified | Fixed import paths                                     |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard

- [Analytics basics](https://us.posthog.com/project/276097/dashboard/963235) - Core analytics dashboard for Rosehack event registration and admin activities

### Insights

- [Registration Funnel](https://us.posthog.com/project/276097/insights/VnaDGdnc) - Conversion funnel from form views to successful registrations
- [Registrations by Type](https://us.posthog.com/project/276097/insights/1Lj6LMfn) - Breakdown of registrations by form type (participant, judge, superadmin)
- [Form Validation Errors](https://us.posthog.com/project/276097/insights/1QRJC1Bx) - Track form validation errors to identify UX issues
- [Admin Dashboard Activity](https://us.posthog.com/project/276097/insights/nVjG5rlG) - Track admin actions including participant views and deletes
- [MLH Marketing Opt-in Rate](https://us.posthog.com/project/276097/insights/90LEfdvy) - Track how many participants opt into MLH marketing communications
