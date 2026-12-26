import { Photo } from "./Photo";
/** A print in a black frame with a white mount, lit from above. */
export function Framed({ id, ratio, sizes }: { id: string; ratio: number; sizes: string }) {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute -inset-x-[22%] -bottom-[14%] -top-[34%] bg-[radial-gradient(closest-side_at_50%_46%,rgb(214_226_204/.24),transparent)]" />
      <div className="relative border-[7px] border-[#070908] bg-[#e9e9e0] p-[var(--mount)] shadow-[0_34px_50px_-18px_#000,0_0_0_1px_rgb(226_238_220/.09)]">
        <div className="relative overflow-hidden" style={{ aspectRatio: ratio }}><Photo id={id} sizes={sizes} /></div>
      </div>
    </div>
  );
}
