"use client";
import { CardFooter } from "../ui/card";
import { Field } from "../ui/field";
import { Button } from "../ui/button";
import { useFields } from "./fields/useFields";

const Footer = () => {
  const {
    form: { metadata },
  } = useFields();

  console.log("id from footer", metadata.id);

  return (
    <CardFooter>
      <Field orientation="horizontal" className="justify-center">
        <Button type="submit" form={metadata.id}>
          Submit
        </Button>
      </Field>
    </CardFooter>
  );
};

export default Footer;
