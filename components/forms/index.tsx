// "use client";
import { Card } from "@/components/ui/card";
import Footer from "@/components/forms/footer";
import Header from "@/components/forms/header";
import Fields from "./fields";
import Status from "@/components/forms/status";
import { withAuth } from "@workos-inc/authkit-nextjs";
import { getStatus } from "@/hooks/get-status";
import Wrapper from "./wrapper";
import Image from "next/image";

const Form = ({ params }) => {
  // const { tenant, form } = await params;
  // const { user } = await withAuth();

  const status = null;

  return (
    <div className="flex justify-center flex-col items-center gap-4">
      {/* <Wrapper form={form} tenant={tenant} user={user} /> */}

      {/* <Image src={logo} alt="logo" width={200} height={200} /> */}
      {status ? (
        <Status status={status} />
      ) : (
        <Card className="w-full sm:max-w-md border-none">
          <Header />
          <Fields />
          <Footer />
        </Card>
      )}
    </div>
  );
};

export default Form;
