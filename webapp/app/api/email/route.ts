import { Resend } from "resend";
import Email from "@/components/email";
import { render } from "@react-email/render";

type EmailType = "CONFIRMATION" | "ACCEPTANCE" | "REJECTION";

export type EmailPayload = {
  name: string;
  position: string;
  preview: string;
  type: EmailType;
};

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

export const POST = async (req: Request) => {
  const { role, type, user } = await req.json();

  const name = `${user.firstname} ${user.lastname}`;

  const payload = {
    name,
    position: role,
    type: type,
    preview: getPreview(type),
  };

  try {
    const { data, error } = await resend.emails.send({
      from: "DesignVerse <info@designverseucr.org>",
      to: ["delivered@resend.dev"],
      //   to: [user.email!],
      subject: getSubject(type),
      react: Email(payload),
    });

    if (error) {
      return Response.json({ error }, { status: 500 });
    }

    return Response.json(data);
  } catch (error) {
    return Response.json({ error }, { status: 500 });
  }
};
