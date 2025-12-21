import { useParams } from "next/navigation";
import * as register from "./register";

type slugs = "register";

const FIELDS = {
  register,
};

export const useFields = () => {
  const { form } = useParams<{ form: slugs }>();
  return FIELDS[form];
};
