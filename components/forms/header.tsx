"use client";
import { CardDescription, CardHeader, CardTitle } from "../ui/card";
import { useFields } from "./fields/useFields";

const Header = () => {
  const {
    form: {
      metadata: { title, description },
    },
  } = useFields();

  return (
    <CardHeader>
      <CardTitle className="text-center">{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
  );
};

export default Header;
