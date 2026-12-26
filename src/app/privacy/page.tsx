import { PolicyPage } from "@/components/PolicyPage";
import { policyPages } from "@/data/policies";
import { meta } from "@/lib/seo";
const policy = policyPages.privacy;
export const metadata = meta(policy.title, policy.intro, "/privacy/");
export default function Page() { return <PolicyPage policy={policy} />; }
