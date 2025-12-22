import { useParams } from "next/navigation";
import * as register from "./register";
import * as judge from "./judge";
import * as superadmin from "./superadmin";
import * as admin from "./admin";

type slugs = "register";

const FIELDS = {
  register,
  judge,
  superadmin,
  admin,
};

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  return FIELDS[form];
};
