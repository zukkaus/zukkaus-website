import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Zukkaus",
  description:
    "Get in touch with Zukkaus for managed IT, security, and cloud infrastructure support. Call (405) 698-0118 or email info@zukkaus.com.",
};

export default function ContactPage() {
  return <Contact />;
}
