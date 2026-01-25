"use client";

import { useParams } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@workos-inc/authkit-nextjs/components";
import * as participant from "@/components/forms/fields/participant";
import * as judge from "@/components/forms/fields/judge";
import * as superadmin from "@/components/forms/fields/superadmin";
import * as volunteer from "@/components/forms/fields/volunteer";
import * as Posthog from "@/lib/posthog";
import { useSendEmail } from "./use-send-email";
import { useTenant } from "./use-tenant";

type slugs = "participant" | "judge" | "superadmin" | "volunteer";

const FIELDS = {
  participant,
  judge,
  superadmin,
  volunteer,
} as const;

const MUTATIONS = {
  participant: api.functions.participants.add,
  judge: api.functions.judges.add,
  superadmin: api.functions.superadmins.add,
  volunteer: api.functions.volunteers.add,
} as const;

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  const slug = form;
  const { user } = useAuth();

  const { headers, tenant } = useTenant();

  const add = useMutation(MUTATIONS[slug]);
  const sendEmail = useSendEmail();

  const onSubmit = async (value: Record<string, unknown>) => {
    const email = value.email as string;
    const firstname = value.firstname as string;
    const lastname = value.lastname as string;

    switch (slug) {
      case "volunteer": {
        const result = await add({
          tenant: tenant.name,
          workos: user!.id,
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            discord: value.discord as string,
            terms: Boolean(value.terms),
          },
        });

        if (result.user) {
          Posthog.pending("volunteer", result.user, tenant.name);
          await sendEmail.mutateAsync({
            role: "volunteer",
            type: "CONFIRMATION",
            user: result.user,
            tenant: tenant.name,
          });

          Posthog.email(
            result.user.email,
            {
              name: result.user.firstname + result.user.lastname,
              position: "volunteer",
              type: "CONFIRMATION",
              preview: "Thank you for applying.",
            },
            tenant.name,
          );
        }

        return result;
      }

      case "participant": {
        const result = await add({
          tenant: tenant.name,
          workos: user!.id,
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            discord: value.discord as string,
            major: value.major as string,
            age: value.age as string,
            country: value.country as string,
            school: value.school as string,
            grade: value.grade as string,
            mlh_marketing: Boolean(value.mlh),
          },
        });

        if (result.user) {
          Posthog.pending("participant", result.user, tenant.name);
          await sendEmail.mutateAsync({
            role: "participant",
            type: "CONFIRMATION",
            user: result.user,
            tenant: tenant.name,
          });

          Posthog.email(
            result.user.email,
            {
              name: result.user.firstname + result.user.lastname,
              position: "participant",
              type: "CONFIRMATION",
              preview: "Thank you for applying.",
            },
            tenant.name,
          );
        }

        return result;
      }

      case "judge": {
        const result = await add({
          tenant: tenant.name,
          workos: user!.id,
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            affiliation: value.affiliation as string,
            title: value.title as string,
            organization: value.organization as string,
          },
        });

        if (result.user) {
          Posthog.pending("judge", result.user, tenant.name);
          await sendEmail.mutateAsync({
            role: "judge",
            type: "CONFIRMATION",
            user: result.user,
            tenant: tenant.name,
          });

          Posthog.email(
            result.user.email,
            {
              name: result.user.firstname + result.user.lastname,
              position: "judge",
              type: "CONFIRMATION",
              preview: "Thank you for applying.",
            },
            tenant.name,
          );
        }

        return result;
      }

      case "superadmin": {
        const result = await add({
          tenant: tenant.name,
          workos: user!.id,
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            discord: value.discord as string,
            major: value.major as string,
            age: value.age as string,
            grade: value.grade as string,
            team: value.team as string,
            authId: user!.id,
          },
        });

        if (result.user) {
          Posthog.pending("superadmin", result.user, tenant.name);
          await sendEmail.mutateAsync({
            role: "superadmin",
            type: "CONFIRMATION",
            user: result.user,
            tenant: tenant.name,
          });

          Posthog.email(
            result.user.email,
            {
              name: result.user.firstname + result.user.lastname,
              position: "superadmin",
              type: "CONFIRMATION",
              preview: "Thank you for applying.",
            },
            tenant.name,
          );
        }

        return result;
      }

      default:
        throw new Error(`Unsupported form: ${slug}`);
    }
  };

  return {
    metadata: { Header: headers[slug] },
    form: FIELDS[slug],
    onSubmit,
  } as const;
};
