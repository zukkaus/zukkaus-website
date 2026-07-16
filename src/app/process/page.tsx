import type { Metadata } from "next";
import Process from "@/components/Process";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Our Process | Zukkaus",
  description:
    "How Zukkaus works: discover, design, deploy, support, and optimize your IT, security, and cloud infrastructure.",
};

export default function ProcessPage() {
  return (
    <>
      <Process />
      <CtaBanner />
    </>
  );
}
