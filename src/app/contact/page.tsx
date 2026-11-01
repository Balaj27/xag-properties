import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/contact/page-view";

export const metadata = pageMetadata({
  title: "Contact Our Houston Commercial Real Estate Team",
  description:
    "Contact XAG Properties at (346) 843-1281 for land, leasing, tenant advisory, and investment sales. Visit our office at 6115 FM 359 in Richmond, Texas.",
  path: "/contact",
});

export default function Page() {
  return <PageView />;
}
