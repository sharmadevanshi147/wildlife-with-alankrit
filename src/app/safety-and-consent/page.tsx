import { PolicyPage } from "@/components/PolicyPage";
import { policyPages } from "@/data/policies";
import { meta } from "@/lib/seo";
const policy = policyPages.safety;
export const metadata = meta(policy.title, policy.intro, "/safety-and-consent/");
export default function Page() { return <PolicyPage policy={policy} />; }
