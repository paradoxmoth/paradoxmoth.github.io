import { useState } from "react";
import { Layout } from "../components/Layout";
import type { Topic } from "../data/schema";
import { MotifFigure, type Lean } from "../illustrations/MotifFigure";
import { ILLUSTRATIONS } from "../illustrations/registry";

/** Dev-only gallery (route exists only under `npm run dev`): every illustration, with lean buttons. */
export function DevIllustrations() {
  const [lean, setLean] = useState<Lean>(null);
  const [round, setRound] = useState(0);

  return (
    <Layout>
      <div className="mb-8 flex flex-wrap items-center gap-3 font-serif text-sm">
        <span className="label-caps text-slate-2">Lean</span>
        {([null, "pro", "con"] as const).map((l) => (
          <button
            key={String(l)}
            type="button"
            onClick={() => setLean(l)}
            className={`rounded-outline border px-3 py-0.5 ${lean === l ? "border-slate bg-slate text-ivory-light" : "border-cloud-dark"}`}
          >
            {l ?? "none"}
          </button>
        ))}
        <button type="button" onClick={() => setRound((r) => r + 1)} className="rounded-outline border border-cloud-dark px-3 py-0.5">
          Redraw
        </button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(ILLUSTRATIONS).map(([id, { category }]) => {
          const topic = { date: "dev", motif: { category, id } } as unknown as Topic;
          return (
            <figure key={`${id}-${round}`} className="rounded-card bg-manilla p-6">
              <MotifFigure topic={topic} lean={lean} className="aspect-square w-full text-slate-2" />
              <figcaption className="label-caps mt-4 text-slate-2">
                {category} · {id}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </Layout>
  );
}
