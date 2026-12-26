import Link from "next/link";
export default function NotFound() {
  return <section className="wrap grid min-h-[80svh] content-center"><h1 className="h-xl max-w-[12ch]">Nothing here but tracks.</h1><p className="lede mt-6">This page does not exist, or has moved on.</p><div className="mt-8"><Link href="/" className="btn btn-line">Back to Home</Link></div></section>;
}
