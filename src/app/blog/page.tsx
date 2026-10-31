import type { Metadata } from "next";
import { PageView } from "@/components/pages/blog/page-view";

export const metadata: Metadata = {
  title: "Insights & Resources",
  description: "Real estate insights and resources from XAG Properties.",
};

export default function Page() {
  return <PageView />;
}
