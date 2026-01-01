import { CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { useFields } from "./fields/useFields";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";

const Fields = () => {
  const {
    form: { fields, metadata, schema, defaultValues },
    onSubmit,
  } = useFields();

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: schema,
    },
    onSubmit: async ({ value }) => {
      console.log("hello world", value);
      onSubmit(value);
      toast.success("Thank you for submitting");
    },
  });

  return (
    <CardContent>
      <form
        id={metadata.id}
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          void form.handleSubmit();
        }}
      >
        <FieldGroup>
          {fields.map(({ name, children }, key) => (
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            <form.Field name={name as any} children={children} key={key} />
          ))}
        </FieldGroup>
      </form>
    </CardContent>
  );
};

export default Fields;
