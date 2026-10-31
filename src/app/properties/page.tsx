import type { Metadata } from "next";
import { PageView } from "@/components/pages/properties/page-view";

export const metadata: Metadata = {
  title: "Properties",
  description: "Browse the XAG Properties property collection.",
};

export default function Page() {
  return <PageView />;
}
