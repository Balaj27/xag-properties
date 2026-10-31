import type { Metadata } from "next";
import { PageView } from "@/components/pages/home/page-view";

export const metadata: Metadata = {
  title: { absolute: "XAG Properties | Real Estate" },
  description:
    "Explore real estate with XAG Properties in Houston and Southeast Texas.",
};

export default function Page() {
  return <PageView />;
}
