import { User } from "@/convex/types";
import * as Posthog from "./posthog";
import { Resend } from "resend";
import Email from "@/components/email";

type Role = "judge" | "participant" | "superadmin" | "volunteer";
export type EmailType = "CONFIRMATION" | "ACCEPTANCE" | "REJECTION";

const resend = new Resend(process.env.RESEND_API_KEY);

const getPreview = (type: EmailType) => {
  if (type === "CONFIRMATION") return "Thank you for Applying";
  if (type === "ACCEPTANCE") return "You have been Accepted!";
  if (type === "REJECTION") return "Application Update";
  return "";
};

const getSubject = (type: EmailType) => {
  if (type === "CONFIRMATION") return "[Confirmation]";
  if (type === "ACCEPTANCE") return "[Acceptance]";
  if (type === "REJECTION") return "[Rejection]";
  return "";
};

export type EmailPayload = {
  name: string;
  position: string;
  preview: string;
  type: EmailType;
};

export const send = async (
  role: Role,
  type: EmailType,
  user: Partial<User>
) => {
  const name = `${user.firstname} ${user.lastname}`;

  const payload = {
    name,
    position: role,
    type: type,
    preview: getPreview(type),
  };

  const response = await resend.emails.send({
    from: "DesignVerse <info@designverseucr.org>",
    to: [user.email!],
    subject: getSubject(type),
    react: Email(payload),
  });

  Posthog.email(user.email!, { ...payload, ...response });
};
