import type { Policy } from "@/data/policies";
export function PolicyPage({ policy }: { policy: Policy }) {
  const draft = policy.sections.some((s) => s.p.some((t) => t.includes("[")));
  return (
    <article className="wrap pt-36 lg:pt-48">
      <h1 className="h-xl">{policy.title}</h1><p className="lede mt-6 max-w-[44ch]">{policy.intro}</p>
      {draft && <p className="todo mt-8 inline-block">Draft. Underlined parts still need real details.</p>}
      <div className="mt-16 max-w-[68ch] space-y-12">
        {policy.sections.map((s) => <section key={s.h}><h2 className="h-md">{s.h}</h2>{s.p.map((t) => <p key={t} className="mt-3 text-mist">{t.split(/(\[[^\]]+\])/).map((x, i) => x.startsWith("[") ? <span key={i} className="todo text-paper">{x.slice(1, -1)}</span> : x)}</p>)}</section>)}
      </div>
    </article>
  );
}
