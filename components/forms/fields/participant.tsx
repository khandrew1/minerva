/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import * as z from "zod";
import {
  ages,
  dietrestrictions,
  genders,
  grades,
  majors,
  shirts,
} from "../../../data/information";
import { countries } from "@/data/countries";
import { schools } from "@/data/schools";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { resources, terms } from "@/data/terms";
import Link from "next/link";
import { SquareArrowOutUpRight } from "lucide-react";
import { statuses } from "@/data/status";

export const metadata = {
  id: "register-form",
};

export const schema = z.object({
  _id: z.optional(z.number()),

  firstname: z
    .string()
    .min(2, "First name must be at least 2 characters.")
    .max(32, "First name must be at most 32 characters."),

  lastname: z
    .string()
    .min(2, "Last name must be at least 2 characters.")
    .max(32, "Last name must be at most 32 characters."),

  email: z
    .email("Please enter a valid email address.")
    .max(64, "Email must be at most 64 characters."),

  telephone: z
    .string()
    .regex(/^[+]?[\d\s().-]{7,20}$/, "Please enter a valid phone number."),

  discord: z
    .string()
    .min(2, "Discord username must be at least 2 characters.")
    .max(32, "Discord username must be at most 32 characters."),

  major: z.enum(majors, "Please select a valid major."),

  age: z.enum(ages, "Please select a valid age."),

  country: z.enum(countries, "Please select a valid country."),

  school: z.enum(schools, "Please select a valid school."),

  grade: z.enum(grades, "Please select a valid grade."),

  gender: z.enum(genders, "Please select a valid gender."),

  shirt: z.enum(shirts, "Please select a valid shirt."),

  dietrestrictions: z.enum(
    dietrestrictions,
    "Please select a valid diet restriction.",
  ),

  resume: z.file().max(250_000).optional(),

  terms: z.literal(true, "You must accept the terms and conditions."),

  mlh: z.boolean(),

  status: z.enum(statuses),
});

export const fields = [
  {
    name: "firstname",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            First Name<span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            className="text-primary"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="John"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "lastname",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Last Name<span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            className="text-primary"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="Doe"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "email",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Email Address<span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            className="text-primary"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="john.doe@gmail.com"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "telephone",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Phone Number<span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            className="text-primary"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="123 456 7890"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "discord",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Discord Username<span className="text-red-500">*</span>
          </FieldLabel>
          <Input
            className="text-primary"
            id={field.name}
            name={field.name}
            value={field.state.value}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            aria-invalid={isInvalid}
            placeholder="john.doe"
            autoComplete="off"
          />
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "major",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Major<span className="text-red-500">*</span>
          </FieldLabel>
          <Select
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
          >
            <SelectTrigger
              id="form-tanstack-select-language"
              aria-invalid={isInvalid}
              className="min-w-30"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="item-aligned">
              {majors.map((major) => (
                <SelectItem key={major} value={major}>
                  {major}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "age",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Age<span className="text-red-500">*</span>
          </FieldLabel>
          <Select
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
          >
            <SelectTrigger
              id="form-tanstack-select-language"
              aria-invalid={isInvalid}
              className="min-w-30"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="item-aligned">
              {ages.map((age) => (
                <SelectItem key={age} value={age}>
                  {age}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "country",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Country<span className="text-red-500">*</span>
          </FieldLabel>
          <Select
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
          >
            <SelectTrigger
              id="form-tanstack-select-language"
              aria-invalid={isInvalid}
              className="min-w-30"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="item-aligned">
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "school",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            School<span className="text-red-500">*</span>
          </FieldLabel>
          <Select
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
          >
            <SelectTrigger
              id="form-tanstack-select-language"
              aria-invalid={isInvalid}
              className="min-w-30"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="item-aligned">
              {schools.map((school) => (
                <SelectItem key={school} value={school}>
                  {school}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "grade",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Grade<span className="text-red-500">*</span>
          </FieldLabel>
          <Select
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
          >
            <SelectTrigger
              id="form-tanstack-select-language"
              aria-invalid={isInvalid}
              className="min-w-30"
            >
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="item-aligned">
              {grades.map((grade) => (
                <SelectItem key={grade} value={grade}>
                  {grade}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "gender",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Gender<span className="text-red-500">*</span>
          </FieldLabel>

          <RadioGroup
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
            className="grid grid-cols-3"
          >
            {genders.map((gender) => (
              <div className="flex items-center space-x-2" key={gender}>
                <RadioGroupItem value={gender} id={gender} />
                <Label className="text-primary" htmlFor={gender}>
                  {gender}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "shirt",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Shirt Size<span className="text-red-500">*</span>
          </FieldLabel>

          <RadioGroup
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
            className="grid grid-cols-3"
          >
            {shirts.map((shirt) => (
              <div className="flex items-center space-x-2" key={shirt}>
                <RadioGroupItem value={shirt} id={shirt} />
                <Label className="text-primary" htmlFor={shirt}>
                  {shirt}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "dietrestrictions",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Diet Restrictions<span className="text-red-500">*</span>
          </FieldLabel>

          <RadioGroup
            name={field.name}
            value={field.state.value}
            onValueChange={field.handleChange}
            className="grid grid-cols-3"
          >
            {dietrestrictions.map((restriction) => (
              <div className="flex items-center space-x-2" key={restriction}>
                <RadioGroupItem value={restriction} id={restriction} />
                <Label className="text-primary" htmlFor={restriction}>
                  {restriction}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "resume",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

      const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        field.handleChange(selectedFile || null);
      };

      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Resume (Optional)
          </FieldLabel>
          <div className="flex items-center gap-4">
            {!field.state.value && (
              <Input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="text-primary"
                id={field.name}
                name={field.name}
              />
            )}
            {field.state.value && (
              <span className="text-sm text-muted-foreground">
                {(field.state.value as File).name}
              </span>
            )}
          </div>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "terms",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Terms and Conditions<span className="text-red-500">*</span>
          </FieldLabel>
          <FieldContent className="text-sm">
            <ul className="list-disc mx-3 text-primary">
              {terms.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>
          </FieldContent>

          <div className="flex flex-col text-sm">
            {resources.map(({ name, url }) => (
              <Link
                href={url}
                key={name}
                className="flex gap-2 items-center text-primary"
              >
                {name}
                <SquareArrowOutUpRight size={16} />
              </Link>
            ))}
          </div>

          <div className="flex items-start gap-3">
            <Checkbox
              name={field.name}
              checked={field.state.value}
              onCheckedChange={field.handleChange}
              id="terms"
            />
            <div className="grid gap-2">
              <Label htmlFor="terms" className="text-primary">
                Accept terms and conditions
              </Label>
              <p className="text-muted-foreground text-sm">
                By clicking this checkbox, you agree to the terms and
                conditions.
              </p>
            </div>
          </div>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
  {
    name: "mlh",
    children: (field: any) => {
      const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
      return (
        <Field data-invalid={isInvalid}>
          <FieldLabel htmlFor={field.name} className="text-primary">
            Major League Hacking
          </FieldLabel>

          <div className="flex items-start gap-3">
            <Checkbox
              name={field.name}
              checked={field.state.value}
              onCheckedChange={field.handleChange}
              id="mlh"
            />
            <div className="grid gap-2">
              <Label htmlFor="mlh" className="text-primary">
                Subscribe to MLH
              </Label>
              <p className="text-muted-foreground text-sm">
                I authorize MLH to send me occasional emails about relevant
                events, career opportunities, and community announcements.
              </p>
            </div>
          </div>
          {isInvalid && <FieldError errors={field.state.meta.errors} />}
        </Field>
      );
    },
  },
];

export const defaultValues = {
  firstname: "",
  lastname: "",
  email: "",
  telephone: "",
  discord: "",
  major: "",
  age: "",
  country: "",
  school: "",
  grade: "",
  gender: "",
  shirt: "",
  dietrestrictions: "",
  terms: false,
  mlh: false,
  resume: null,
  status: "PENDING",
};
