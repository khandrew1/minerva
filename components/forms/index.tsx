"use client";

import * as React from "react";
import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import Footer from "./footer";
import Header from "./header";
import Fields from "./fields";
import favicon from "@/app/favicon.ico";
import { useFields } from "./fields/useFields";
import Image from "next/image";
import { ConvexClientProvider } from "../../lib/convex-provider";

const Form = () => {
  const { schema, defaultValues } = useFields();

  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: schema,
    },
    onSubmit: async ({ value }) => {
      toast("You submitted the following values:", {
        description: (
          <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
            <code>{JSON.stringify(value, null, 2)}</code>
          </pre>
        ),
        position: "bottom-right",
        classNames: {
          content: "flex flex-col gap-2",
        },
        style: {
          "--border-radius": "calc(var(--radius)  + 4px)",
        } as React.CSSProperties,
      });
    },
  });

  return (
    <ConvexClientProvider>
      <div className="flex justify-center flex-col items-center gap-4">
        <Image src={favicon} alt="logo" height={100} />
        <Card className="w-full sm:max-w-md">
          <Header />
          <Fields form={form} />
          <Footer />
        </Card>
      </div>
    </ConvexClientProvider>
  );
};

export default Form;
