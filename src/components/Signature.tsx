import { PLACEHOLDER, site, siteName } from "@/data/site";
export const Signature = () => site.signature
  ? <img src={site.signature} alt={`${siteName}, signature`} width={900} height={142} className="h-auto w-72" />
  : <span className="todo inline-block font-serif text-2xl">{PLACEHOLDER.signature}</span>;
