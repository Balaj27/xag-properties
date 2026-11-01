import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/home/page-view";

export const metadata = pageMetadata({
  title: "XAG Properties | Houston Commercial Real Estate",
  description:
    "Commercial real estate in Houston and Southeast Texas. Explore land, leasing, tenant advisory, and investment sales with XAG Properties.",
  path: "/",
  absoluteTitle: true,
});

export default function Page() {
  return <PageView />;
}
