import { User } from "@/convex/types";
import posthog from "posthog-js";
import { EmailPayload } from "./email";
import { CreateEmailResponse } from "resend";

type Role = "judge" | "participant" | "superadmin" | "volunteer";

const getPayload = (role: Role, user: Partial<User>) => {
  return {
    role: role,
    email: user.email,
    username: `${user.firstname} ${user.lastname}`,
    shirt: user.shirt,
    gender: user.gender,
  };
};

export const pending = (role: Role, user: Partial<User>) => {
  posthog.capture("user_pending", getPayload(role, user));
};

export const accepted = (role: Role, user: Partial<User>) => {
  posthog.capture("user_accepted", getPayload(role, user));
};

export const rejected = (role: Role, user: Partial<User>) => {
  posthog.capture("user_rejected", getPayload(role, user));
};

export const deleted = (role: Role, user: Partial<User>) => {
  posthog.capture("user_deleted", getPayload(role, user));
};

export const email = (
  email: string,
  payload: EmailPayload & CreateEmailResponse
) => {
  posthog.capture("email", {
    role: payload.position,
    name: payload.name,
    email: email,
    type: payload.type,
  });
};
