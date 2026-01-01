import { CardFooter } from "../ui/card";
import { Field } from "../ui/field";
import { Button } from "../ui/button";
import { useFields } from "./fields/useFields";

const Footer = () => {
  const {
    form: {
      metadata: { id },
    },
  } = useFields();

  return (
    <CardFooter>
      <Field orientation="horizontal" className="justify-center">
        <Button type="submit" form={id}>
          Submit
        </Button>
      </Field>
    </CardFooter>
  );
};

export default Footer;
