import { Card } from "@/components/ui/card";
import Footer from "@/components/forms/footer";
import Header from "@/components/forms/header";
import Fields from "./fields";
import favicon from "../../app/favicon.ico";
import Image from "next/image";

const Form = () => {
  return (
    <div className="flex justify-center flex-col items-center gap-4">
      <Image src={favicon} alt="logo" height={100} />
      <Card className="w-full sm:max-w-md border-none">
        <Header />
        <Fields />
        <Footer />
      </Card>
    </div>
  );
};

export default Form;
