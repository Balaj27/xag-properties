import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/properties/page-view";

export const metadata = pageMetadata({
  title: "Houston Commercial Properties for Sale & Lease",
  description:
    "Explore Houston and Southeast Texas commercial properties for sale and lease. Browse retail, office, industrial, land, and mixed-use listings on our map.",
  path: "/properties",
});

export default function Page() {
  return <PageView />;
}
