"use client";
import { Card } from "@/components/ui/card";
import Footer from "@/components/forms/footer";
import Header from "@/components/forms/header";
import Fields from "./fields";
import Image from "next/image";
import { useTenant } from "@/hooks/use-tenant";

const Form = () => {
  const {
    tenant: { logo },
  } = useTenant();

  return (
    <div className="flex justify-center flex-col items-center gap-4 p-4">
      <Image src={logo} alt="logo" width={200} height={200} />
      <Card className="w-full sm:max-w-md border-none">
        <Header />
        <Fields />
        <Footer />
      </Card>
    </div>
  );
};

export default Form;
