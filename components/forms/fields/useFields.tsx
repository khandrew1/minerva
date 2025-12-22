import { useParams } from "next/navigation";
import * as register from "./register";
import * as judge from "./judge";

type slugs = "register";

const FIELDS = {
  register,
  judge,
};

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  return FIELDS[form];
};
