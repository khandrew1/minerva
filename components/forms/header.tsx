"use client";
import { CardHeader } from "../ui/card";
import { useFields } from "../../hooks/use-fields";

const Header = () => {
  const {
    metadata: { Header },
  } = useFields();

  return (
    <CardHeader>
      <Header />
    </CardHeader>
  );
};

export default Header;
