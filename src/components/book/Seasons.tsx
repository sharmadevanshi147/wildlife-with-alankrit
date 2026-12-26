import { seasons } from "@/data/safaris";
import { MONTHS } from "@/lib/months";
const order = [10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9];
export function Seasons() {
  return (
    <div className="space-y-10">
      {seasons.map((s) => (
        <div key={s.name} className="grid gap-x-12 gap-y-4 border-t border-paper/12 pt-7 lg:grid-cols-[1fr_2fr]">
          <div><h3 className="h-md">{s.name}</h3><p className="mt-2 max-w-[38ch] text-mist">{s.note}</p></div>
          <ol className="grid grid-cols-12 items-end gap-1 self-end sm:gap-1.5">
            {order.map((m) => {
              const best = s.best.includes(m), good = s.good.includes(m);
              return <li key={m} className="text-center"><span aria-hidden className={`block rounded-md ${best ? "h-20 bg-[#a9c19d]" : good ? "h-11 bg-[#4d6652]" : "h-1.5 bg-paper/12"}`} /><span aria-hidden className={`mt-2 block text-sm sm:text-base ${best || good ? "" : "text-mist/70"}`}><span className="sm:hidden">{MONTHS[m - 1][0]}</span><span className="max-sm:hidden">{MONTHS[m - 1].slice(0, 3)}</span></span><span className="sr-only">{MONTHS[m - 1]}: {best ? "best" : good ? "good" : "quiet or closed"}</span></li>;
            })}
          </ol>
        </div>
      ))}
      <p aria-hidden className="flex flex-wrap gap-x-7 gap-y-2 text-base text-mist"><span className="flex items-center gap-2"><i className="h-4 w-4 rounded bg-[#a9c19d]" />Best</span><span className="flex items-center gap-2"><i className="h-4 w-4 rounded bg-[#4d6652]" />Good</span><span className="flex items-center gap-2"><i className="h-1.5 w-4 rounded bg-paper/20" />Quiet or closed</span></p>
    </div>
  );
}
