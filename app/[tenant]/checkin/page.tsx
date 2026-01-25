"use client";

import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { QRCodeSVG } from "qrcode.react";

const Checkin = () => {
  const user = {
    id: "USER-12345",
    firstname: "John",
    lastname: "Doe",
    email: "john.doe@example.com",
    role: "Participant",
  };

  const { id, firstname, lastname, email, role } = user;

  const qrcode = JSON.stringify({ id, firstname, lastname, email });

  return (
    <div className="flex justify-center flex-col items-center gap-4 p-4">
      <Card className="border-none">
        <CardHeader>
          <CardTitle className="text-center text-primary">
            {firstname} {lastname}
          </CardTitle>
          <CardDescription className="text-center">{email}</CardDescription>
          <CardDescription className="text-center">{role}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white p-4 rounded-lg">
            {qrcode ? <QRCodeSVG value={qrcode} /> : <div>Loading...</div>}
          </div>

          <div className="text-center mt-4">
            <p className="text-xs text-muted-foreground">ID: {id}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Checkin;
