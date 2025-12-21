import { CardContent } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { useFields } from "./fields/useFields";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Fields = ({ form }: { form: any }) => {
  const { fields, metadata } = useFields();

  return (
    <CardContent>
      <form
        id={metadata.id}
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup>
          {fields.map(({ name, children }, key) => (
            <form.Field name={name} children={children} key={key} />
          ))}
        </FieldGroup>
      </form>
    </CardContent>
  );
};

export default Fields;
