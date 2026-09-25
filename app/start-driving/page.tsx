import type { Metadata } from "next";
import React from "react";
import {
  Accept,
  DriverX,
  FAQ,
  Fleet,
  Need,
  ReadyToStartDriving,
  Requirements,
  Schedule,
  Start,
  StartDriving,
  Vehicle,
} from "@/components/start-driving";

export const metadata: Metadata = {
  title: "Start Driving Today | Zoiko Rides",
  description:
    "Start driving with Zoiko Rides. Check driver requirements, complete identity verification, submit documents, add your vehicle, and get ready to drive.",
};

export default function Page() {
  return (
    <main>
      <StartDriving />
      <Need />
      <Requirements />
      <Start />
      <Vehicle />
      <Accept />
      <Schedule />
      <Fleet />
      <DriverX />
      <FAQ />
      <ReadyToStartDriving />
    </main>
  );
}