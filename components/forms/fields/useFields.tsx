import { useParams } from "next/navigation";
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

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  return FIELDS[form];
};
