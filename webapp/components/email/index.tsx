// "use client";

import { EmailPayload } from "../../lib/email";
import Acceptance from "../../emails/acceptance";
import Confirmation from "../../emails/confirmation";
import Rejection from "../../emails/rejection";

const Email = ({ type, name, position, preview }: EmailPayload) => {
  switch (type) {
    case "CONFIRMATION":
      return <Confirmation name={name} position={position} preview={preview} />;
    case "ACCEPTANCE":
      return <Acceptance name={name} position={position} preview={preview} />;
    case "REJECTION":
      return <Rejection name={name} position={position} preview={preview} />;
    default:
      return null;
  }
};

export default Email;
