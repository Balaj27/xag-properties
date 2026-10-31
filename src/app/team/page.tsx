import type { Metadata } from "next";
import { PageView } from "@/components/pages/team/page-view";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the advisors and specialists behind XAG Properties.",
};

export default function Page() {
  return <PageView />;
}
