import { CardFooter } from "../ui/card";
import { Field } from "../ui/field";
import { Button } from "../ui/button";
import { useFields } from "./fields/useFields";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Footer = ({ form }: { form: any }) => {
  const {
    metadata: { id },
  } = useFields();

  return (
    <CardFooter>
      <Field orientation="horizontal">
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button type="submit" form={id}>
          Submit
        </Button>
      </Field>
    </CardFooter>
  );
};

export default Footer;
