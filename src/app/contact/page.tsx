import type { Metadata } from "next";
import { PageView } from "@/components/pages/contact/page-view";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the XAG Properties team.",
};

export default function Page() {
  return <PageView />;
}
