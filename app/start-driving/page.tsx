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