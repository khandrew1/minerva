"use client";

import { useParams } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as participant from "../components/forms/fields/participant";
import * as judge from "../components/forms/fields/judge";
import * as superadmin from "../components/forms/fields/superadmin";
import posthog from "posthog-js";

type slugs = "participant" | "judge" | "superadmin";

const FIELDS = {
  participant,
  judge,
  superadmin,
};

const MUTATIONS = {
  participant: api.functions.participants.add,
  judge: api.functions.judges.add,
  superadmin: api.functions.superadmins.add,
} as const;

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  const slug = form;

  const add = useMutation(MUTATIONS[slug]);

  const onSubmit = async (value: Record<string, unknown>) => {
    const email = value.email as string;
    const firstname = value.firstname as string;
    const lastname = value.lastname as string;

    switch (slug) {
      case "participant": {
        const result = await add({
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            discord: value.discord as string,
            major: value.major as string,
            age: Number(value.age as string | number),
            country: value.country as string,
            school: value.school as string,
            grade: value.grade as string,
            mlh_marketing: Boolean(value.mlh),
          },
        });

        // Identify user and capture registration event
        posthog.identify(email, {
          email: email,
          name: `${firstname} ${lastname}`,
          user_type: "participant",
          school: value.school as string,
          major: value.major as string,
          country: value.country as string,
        });

        posthog.capture("participant_registration_submitted", {
          form_type: "participant",
          school: value.school as string,
          major: value.major as string,
          grade: value.grade as string,
          country: value.country as string,
          mlh_marketing_opted_in: Boolean(value.mlh),
        });

        return result;
      }

      case "judge": {
        const result = await add({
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

        // Identify user and capture application event
        posthog.identify(email, {
          email: email,
          name: `${firstname} ${lastname}`,
          user_type: "judge",
          organization: value.organization as string,
          title: value.title as string,
        });

        posthog.capture("judge_application_submitted", {
          form_type: "judge",
          affiliation: value.affiliation as string,
          organization: value.organization as string,
          title: value.title as string,
        });

        return result;
      }

      case "superadmin": {
        const result = await add({
          user: {
            firstname: firstname,
            lastname: lastname,
            email: email,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            discord: value.discord as string,
            major: value.major as string,
            age: Number(value.age as string | number),
            grade: value.grade as string,
            team: value.team as string,
          },
        });

        // Identify user and capture registration event
        posthog.identify(email, {
          email: email,
          name: `${firstname} ${lastname}`,
          user_type: "superadmin",
          team: value.team as string,
          major: value.major as string,
        });

        posthog.capture("superadmin_registration_submitted", {
          form_type: "superadmin",
          team: value.team as string,
          major: value.major as string,
          grade: value.grade as string,
        });

        return result;
      }

      default:
        throw new Error(`Unsupported form: ${slug}`);
    }
  };

  return {
    form: FIELDS[slug],
    onSubmit,
  } as const;
};
