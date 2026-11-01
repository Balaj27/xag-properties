import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/blog/page-view";

export const metadata = pageMetadata({
  title: "News Room",
  description:
    "Explore news, property insights, and real estate resources from XAG Properties, serving commercial real estate clients across Houston and Southeast Texas.",
  path: "/blog",
});

export default function Page() {
  return <PageView />;
}
