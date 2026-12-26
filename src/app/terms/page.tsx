import { PolicyPage } from "@/components/PolicyPage";
import { policyPages } from "@/data/policies";
import { meta } from "@/lib/seo";
const policy = policyPages.terms;
export const metadata = meta(policy.title, policy.intro, "/terms/");
export default function Page() { return <PolicyPage policy={policy} />; }
