import { useEffect, useState } from "react";
import {
  FLEET,
  PULLED_AT,
  RETURNS,
  formatWhen,
  isDue,
  lasted,
  nextWake,
  nowMinutes,
  nyNow,
  type Bot,
  type Clock,
} from "@/data/fleet";
import { Octopus } from "@/components/octopus";

const OK = new Set(
  FLEET.filter((bot) => RETURNS[bot.id]?.[0]?.kind === "ok").map((bot) => bot.id),
);

export function Deck() {
  const [selectedId, setSelectedId] = useState("hunt");
  const [clock, setClock] = useState<Clock | null>(null);

  useEffect(() => {
    const pull = () => setClock(nyNow());
    pull();
    const id = window.setInterval(pull, 15_000);
    return () => window.clearInterval(id);
  }, []);

  const mins = clock ? nowMinutes(clock) : null;
  const selected = FLEET.find((bot) => bot.id === selectedId) ?? FLEET[0]!;

  function choose(id: string, fromOctopus: boolean) {
    setSelectedId(id);
    if (fromOctopus) {
      window.requestAnimationFrame(() => {
        document.getElementById(`arm-${id}`)?.scrollIntoView({ block: "nearest" });
      });
    }
  }

  return (
    <main className="min-h-dvh bg-ink text-mist">
      <header className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 pt-5 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-widest text-phosphor">OCTANT</p>
            <h1 className="mt-1 text-3xl leading-tight sm:text-4xl">What your bots actually did.</h1>
          </div>
          <p className="shrink-0 font-mono text-xs text-foam tabular-nums">{clock?.label ?? "ET"}</p>
        </div>
        <p className="max-w-2xl text-sm text-foam">
          Pulled {formatWhen(PULLED_AT)}. A schedule wakes, does one pass, and comes back. This is that tide. None of them are out right now.
        </p>
      </header>

      <div className="mx-auto grid w-full max-w-6xl items-start gap-4 px-4 py-4 sm:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
        <div className="flex flex-col gap-4">
          <section className="rounded-card border border-line bg-panel px-4 py-4">
            <p className="font-mono text-xs tracking-widest text-phosphor">MANTLE</p>
            <h2 className="mt-2 text-2xl text-mist">Five arms were turned away.</h2>
            <p className="mt-2 text-sm text-foam">
              Rate limit. Each of those wakes lasted under a second, so the method never started. This is not a login. GitHub is not what stopped them. Five hourly schedules are hitting the same ceiling, and the next hour will do it again unless they stop stacking.
            </p>
            <p className="mt-3 text-sm text-mist">
              Physics came back {formatWhen(RETURNS.audit![0]!.at)}: {RETURNS.audit![0]!.title}. That one runs once a day, and it got through.
            </p>
          </section>
          <div className="tank">
            <Octopus selectedId={selected.id} okIds={OK} onSelect={(id) => choose(id, true)} />
            <p className="px-2 pb-2 text-center font-mono text-xs text-foam">
              Lit suckers are the arm that finished. Dark arms were turned away. Tap one.
            </p>
          </div>
        </div>

        <ol className="flex flex-col gap-2 pb-16">
          {FLEET.map((bot, index) => (
            <ArmRow
              key={bot.id}
              bot={bot}
              index={index}
              open={bot.id === selected.id}
              mins={mins}
              onChoose={() => choose(bot.id, false)}
            />
          ))}
        </ol>
      </div>
    </main>
  );
}

function ArmRow({
  bot,
  index,
  open,
  mins,
  onChoose,
}: {
  bot: Bot;
  index: number;
  open: boolean;
  mins: number | null;
  onChoose: () => void;
}) {
  const returns = RETURNS[bot.id] ?? [];
  const last = returns[0];
  const turned = last?.kind === "rate_limit";
  const tide =
    mins == null
      ? "Reading the clock."
      : !isDue(bot, mins)
        ? `Coiled until ${nextWake(bot, mins)}.`
        : `On the clock. Next notch ${nextWake(bot, mins)}.`;

  return (
    <li id={`arm-${bot.id}`} className="rounded-card border border-line bg-panel">
      <button type="button" aria-expanded={open} onClick={onChoose} className="flex w-full min-h-11 flex-col gap-1 px-4 py-3 text-left">
        <span className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-xs text-phosphor tabular-nums">
            {String(index + 1).padStart(2, "0")}
            <span className="ml-2 text-mist">{bot.name}</span>
          </span>
          <span className="shrink-0 font-mono text-xs text-foam">{turned ? "Turned away" : "Back"}</span>
        </span>
        <span className="text-sm text-mist">
          {turned
            ? `Rate limit · ${last ? formatWhen(last.at) : ""}`
            : last
              ? `${last.title} · ${formatWhen(last.at)}`
              : "No return in this pull."}
        </span>
        <span className="text-sm text-foam">{tide}</span>
      </button>
      {open ? (
        <div className="flex flex-col gap-4 border-t border-line px-4 py-4">
          <p className="text-sm text-mist">{bot.aim}</p>
          <p className="font-mono text-xs text-foam">{bot.cadence}</p>

          <section>
            <h3 className="text-lg">Last three wakes</h3>
            <ol className="mt-2 flex flex-col gap-3">
              {returns.map((item) => (
                <li key={item.at} className="text-sm">
                  <span className={item.kind === "ok" ? "text-phosphor" : "text-mist"}>
                    {item.kind === "ok" ? item.title : "Turned away"}
                  </span>
                  <span className="block text-foam">
                    {formatWhen(item.at)} · {lasted(item.ms)}
                    {item.kind === "rate_limit" ? " · rate limit, pass did not start" : " · finished"}
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3 className="text-lg">Access</h3>
            <dl className="mt-2 flex flex-col gap-3 text-sm">
              <Fact k="Runs as" v={bot.runsAs} />
              <Fact k="Extra login" v={bot.extraLogin} />
              <Fact k="Reads" v={bot.reads} />
              <Fact k="Writes" v={bot.writes} />
              <Fact k="Where you come in" v={turned ? "Not for a password. This wake died on the rate limit before it could ask you for anything." : bot.you} />
              <Fact k="When it stops" v={bot.stops} />
            </dl>
          </section>

          <details className="group">
            <summary className="min-h-11 cursor-pointer list-none py-2 text-sm text-phosphor">
              How a real pass moves, when it is allowed to start
            </summary>
            <ol className="flex flex-col">
              {bot.phases.map((phase, i) => (
                <li key={phase.name} className="border-t border-line py-3">
                  <p className="font-mono text-xs text-foam tabular-nums">
                    {String(i + 1).padStart(2, "0")} <span className="text-mist">{phase.name}</span>
                  </p>
                  <p className="mt-1 text-sm text-mist">{phase.doing}</p>
                  <p className="mt-1 text-sm text-foam">{phase.how}</p>
                </li>
              ))}
            </ol>
            <div className="grid gap-4 border-t border-line py-3 sm:grid-cols-2">
              <div>
                <h3 className="text-lg">It will not</h3>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-foam">
                  {bot.refuses.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-lg">You get back</h3>
                <ul className="mt-2 flex flex-col gap-2 text-sm text-foam">
                  {bot.returns.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </details>
        </div>
      ) : null}
    </li>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-1 gap-0.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-3">
      <dt className="font-mono text-xs text-phosphor">{k}</dt>
      <dd className="text-mist">{v}</dd>
    </div>
  );
}
