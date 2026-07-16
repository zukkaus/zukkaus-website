import type { Metadata } from "next";
import Services from "@/components/Services";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Services | Zukkaus",
  description:
    "Microsoft licensing, SentinelOne endpoint security, Proofpoint Essentials, Exclaimer, AWS infrastructure, and managed IT support from Zukkaus.",
};

export default function ServicesPage() {
  return (
    <>
      <Services />
      <CtaBanner />
    </>
  );
}
