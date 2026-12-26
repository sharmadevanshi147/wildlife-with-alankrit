import { PolicyPage } from "@/components/PolicyPage";
import { policyPages } from "@/data/policies";
import { meta } from "@/lib/seo";
const policy = policyPages.shipping;
export const metadata = meta(policy.title, policy.intro, "/shipping-and-refunds/");
export default function Page() { return <PolicyPage policy={policy} />; }
