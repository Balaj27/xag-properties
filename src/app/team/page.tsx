import { pageMetadata } from "@/lib/seo";
import { PageView } from "@/components/pages/team/page-view";

export const metadata = pageMetadata({
  title: "Meet Our Houston Commercial Real Estate Team",
  description:
    "Meet the XAG Properties brokers and advisors serving Houston and Southeast Texas. Connect with specialists in retail, land, leasing, and investment sales.",
  path: "/team",
});

export default function Page() {
  return <PageView />;
}
