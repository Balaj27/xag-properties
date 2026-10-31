import type { Metadata } from "next";
import { PageView } from "@/components/pages/about/page-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet XAG Properties and the people behind our real estate team.",
};

export default function Page() {
  return <PageView />;
}
