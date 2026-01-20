"use client";
import { EmailPayload } from "@/lib/email";
import Acceptance from "../../emails/acceptance";
import Confirmation from "../../emails/confirmation";
import Rejection from "../../emails/rejection";

const Email = ({ type, name, position, preview }: EmailPayload) => {
  if (type === "CONFIRMATION")
    return <Confirmation name={name} position={position} preview={preview} />;
  if (type === "ACCEPTANCE")
    return <Acceptance name={name} position={position} preview={preview} />;
  if (type === "REJECTION")
    return <Rejection name={name} position={position} preview={preview} />;
};

export default Email;
