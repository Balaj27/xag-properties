import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/blog/page-view";

export const metadata = pageMetadata({
  title: "Real Estate Insights & Resources",
  description:
    "Explore property insights, buying and selling guidance, and real estate resources from the XAG Properties team in Houston and Southeast Texas.",
  path: "/blog",
});

export default function Page() {
  return <PageView />;
}
