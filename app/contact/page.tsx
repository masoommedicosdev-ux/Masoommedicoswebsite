import type { Metadata } from "next";
import { ContactContent } from "@/features/contact/contact-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Masoom Medicos for support, inquiries, and partnerships.",
};

export default function ContactPage() {
  return <ContactContent />;
}
