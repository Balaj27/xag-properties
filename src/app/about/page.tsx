import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/about/page-view";

export const metadata = pageMetadata({
  title: "About Our Commercial Real Estate Firm",
  description:
    "Get to know XAG Properties, a Houston commercial real estate team focused on land, leasing, tenant advisory, and investment sales across Southeast Texas.",
  path: "/about",
});

export default function Page() {
  return <PageView />;
}
