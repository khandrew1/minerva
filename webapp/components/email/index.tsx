"use client";
import { EmailPayload } from "../../lib/email";
import Acceptance from "../../../email/emails/acceptance";
import Confirmation from "../../../email/emails/confirmation";
import Rejection from "../../../email/emails/rejection";

const Email = ({ type, name, position, preview }: EmailPayload) => {
  if (type === "CONFIRMATION")
    return <Confirmation name={name} position={position} preview={preview} />;
  if (type === "ACCEPTANCE")
    return <Acceptance name={name} position={position} preview={preview} />;
  if (type === "REJECTION")
    return <Rejection name={name} position={position} preview={preview} />;
};

export default Email;
