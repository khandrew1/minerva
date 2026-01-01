"use client";

import { useParams } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import * as participant from "./participant";
import * as judge from "./judge";
import * as superadmin from "./superadmin";
import * as admin from "./admin";

type slugs = "participant" | "judge" | "superadmin" | "admin";

const FIELDS = {
  participant,
  judge,
  superadmin,
  admin,
};

const MUTATIONS = {
  participant: api.functions.participants.add,
  judge: api.functions.judges.add,
  superadmin: api.functions.superadmins.add,
  admin: api.functions.admins.add,
} as const;

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  const slug = form;

  const add = useMutation(MUTATIONS[slug]);

  const onSubmit = async (value: Record<string, unknown>) => {
    switch (slug) {
      case "participant":
        return add({
          user: {
            first_name: value.firstname as string,
            last_name: value.lastname as string,
            email: value.email as string,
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

      case "judge":
        return add({
          user: {
            first_name: value.firstname as string,
            last_name: value.lastname as string,
            email: value.email as string,
            telephone: value.telephone as string,
            gender: value.gender as string,
            shirt: value.shirt as string,
            affiliation: value.affiliation as string,
            title: value.title as string,
            organization: value.organization as string,
          },
        });

      case "admin":
        return add({
          user: {
            first_name: value.firstname as string,
            last_name: value.lastname as string,
            email: value.email as string,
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

      case "superadmin":
        return add({
          user: {
            first_name: value.firstname as string,
            last_name: value.lastname as string,
            email: value.email as string,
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

      default:
        throw new Error(`Unsupported form: ${slug}`);
    }
  };

  return {
    form: FIELDS[slug],
    onSubmit,
  } as const;
};
