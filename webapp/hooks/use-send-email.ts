import { useMutation } from "@tanstack/react-query";
import { SuperUser } from "@/types/users";

type Role = "judge" | "participant" | "superadmin" | "volunteer";
type EmailType = "CONFIRMATION" | "ACCEPTANCE" | "REJECTION";

interface SendEmailPayload {
  role: Role;
  type: EmailType;
  user: SuperUser;
}

export const useSendEmail = () => {
  return useMutation({
    mutationFn: async (payload: SendEmailPayload) => {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to send email");
      }

      return response.json();
    },
  });
};
