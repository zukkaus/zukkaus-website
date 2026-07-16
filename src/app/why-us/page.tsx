import type { Metadata } from "next";
import Trust from "@/components/Trust";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Why Zukkaus",
  description:
    "Why businesses choose Zukkaus for managed IT: one accountable team, transparent pricing, proactive monitoring, and a security-first approach.",
};

export default function WhyUsPage() {
  return (
    <>
      <Trust />
      <CtaBanner />
    </>
  );
}
