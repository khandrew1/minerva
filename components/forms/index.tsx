"use client";

import { Card } from "@/components/ui/card";
import Footer from "./footer";
import Header from "./header";
import Fields from "./fields";
import favicon from "@/app/favicon.ico";
import Image from "next/image";

const Form = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-4">
      <Image src={favicon} alt="logo" height={100} />
      <Card className="w-full sm:max-w-md">
        <Header />
        <Fields />
        <Footer />
      </Card>
    </div>
  );
};

export default Form;
