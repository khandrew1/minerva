/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import * as z from "zod";

export const metadata = {
  title: "Register",
  description:
    "Welcome to Rosehack 2026! Rosehack 2026 is a UC Riverside's minority focused, 24-hour hackathon, and one of the few women-centric hackathons in California. RoseHack is hosted yearly by Women in Computing (WINC), a student organization on campus centered around supporting, celebrating, and advocating for women and other underrepresented groups in all aspects of the computing field. The event will take place on January 24, 2026. Participants are not required to stay the full duration of the event, but are encouraged to checkout the various events, workshops, and opportunities that are available. We will not be providing travel reimbursement at this time.",
  id: "register-form",
};

export const schema = z.object({
  title: z
    .string()
    .min(5, "Bug title must be at least 5 characters.")
    .max(32, "Bug title must be at most 32 characters."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
});

export const fields = [
  {
    name: "title",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name}>Bug Title</FieldLabel>
          <Input
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="Login button not working on mobile"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "description",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name}>Description</FieldLabel>
          <InputGroup>
            <InputGroupTextarea
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              placeholder="I'm having an issue with the login button on mobile."
              rows={6}
              className="min-h-24 resize-none"
              aria-invalid={isInvalid}
            />
            <InputGroupAddon align="block-end">
              <InputGroupText className="tabular-nums">
                {field.state.value.length}/100 characters
              </InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <FieldDescription>
            Include steps to reproduce, expected behavior, and what actually
            happened.
          </FieldDescription>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
];

export const defaultValues = {
  title: "",
  description: "",
};
