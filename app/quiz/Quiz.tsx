"use client";

import { useState } from "react";
import { DOMANDE, SCALA, TRATTI } from "./data";
import { calcolaRisultati, type Risposte } from "./scoring";

type Fase = "intro" | "domande" | "risultati";

const TOTALE = DOMANDE.length;

export default function Quiz() {
  const [fase, setFase] = useState<Fase>("intro");
  const [indice, setIndice] = useState(0);
  const [risposte, setRisposte] = useState<Risposte>({});

  function rispondi(valore: number | string) {
    const domanda = DOMANDE[indice];
    setRisposte((r) => ({ ...r, [domanda.id]: valore }));
    if (indice < TOTALE - 1) {
      setIndice(indice + 1);
    } else {
      setFase("risultati");
      window.scrollTo({ top: 0 });
    }
  }

  function ricomincia() {
    setRisposte({});
    setIndice(0);
    setFase("intro");
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto w-full max-w-2xl px-5 py-10 sm:py-16">
        {fase === "intro" && <Intro onStart={() => setFase("domande")} />}
        {fase === "domande" && (
          <Domanda
            indice={indice}
            risposta={risposte[DOMANDE[indice].id]}
            onRispondi={rispondi}
            onIndietro={() => (indice > 0 ? setIndice(indice - 1) : setFase("intro"))}
          />
        )}
        {fase === "risultati" && <Risultati risposte={risposte} onRicomincia={ricomincia} />}
      </main>
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="space-y-6">
      <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Test delle attitudini</p>
      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
        Per quale lavoro o impresa sei portato davvero?
      </h1>
      <p className="text-lg leading-relaxed text-stone-600">
        Rispondi a {TOTALE} domande sul tuo carattere e sul tuo modo di lavorare. Alla fine scopri:
      </p>
      <ul className="space-y-3 text-stone-700">
        <li className="flex gap-3"><span className="text-amber-600">●</span>il tuo profilo attitudinale e i tuoi punti di forza;</li>
        <li className="flex gap-3"><span className="text-amber-600">●</span>le attività che a regime possono rendere almeno 3.000–6.000 € al mese e che si imparano in meno di un anno;</li>
        <li className="flex gap-3"><span className="text-amber-600">●</span>i settori in cui ha più senso avviare un&apos;attività tua, con idee concrete.</li>
      </ul>
      <p className="text-sm text-stone-500">Tempo richiesto: circa 5 minuti. Rispondi d&apos;istinto, non esistono risposte giuste.</p>
      <button
        onClick={onStart}
        className="w-full rounded-xl bg-stone-900 px-6 py-4 text-lg font-semibold text-white transition hover:bg-stone-700 sm:w-auto"
      >
        Inizia il test
      </button>
    </section>
  );
}

function Domanda({
  indice,
  risposta,
  onRispondi,
  onIndietro,
}: {
  indice: number;
  risposta: number | string | undefined;
  onRispondi: (v: number | string) => void;
  onIndietro: () => void;
}) {
  const d = DOMANDE[indice];
  const percentuale = Math.round((indice / TOTALE) * 100);
  const bottone = (selezionato: boolean) =>
    `w-full rounded-xl border px-5 py-4 text-left text-base transition ${
      selezionato
        ? "border-stone-900 bg-stone-900 text-white"
        : "border-stone-300 bg-white hover:border-stone-900"
    }`;

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-stone-500">
          <span>Domanda {indice + 1} di {TOTALE}</span>
          <span>{d.tipo === "vincolo" ? "La tua situazione" : "Il tuo carattere"}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200">
          <div className="h-full bg-amber-500 transition-all" style={{ width: `${percentuale}%` }} />
        </div>
      </div>

      <h2 className="text-2xl font-bold leading-snug">{d.testo}</h2>

      {d.tipo === "scala" && (
        <div className="space-y-3">
          <p className="text-sm text-stone-500">Quanto ti rispecchia?</p>
          {SCALA.map((etichetta, i) => (
            <button key={etichetta} onClick={() => onRispondi(i + 1)} className={bottone(risposta === i + 1)}>
              {etichetta}
            </button>
          ))}
        </div>
      )}

      {d.tipo === "scelta" && (
        <div className="space-y-3">
          {d.opzioni.map((o, i) => (
            <button key={o.testo} onClick={() => onRispondi(i)} className={bottone(risposta === i)}>
              {o.testo}
            </button>
          ))}
        </div>
      )}

      {d.tipo === "vincolo" && (
        <div className="space-y-3">
          {d.opzioni.map((o) => (
            <button key={o.valore} onClick={() => onRispondi(o.valore)} className={bottone(risposta === o.valore)}>
              {o.testo}
            </button>
          ))}
        </div>
      )}

      <button onClick={onIndietro} className="text-sm font-medium text-stone-500 hover:text-stone-900">
        ← Indietro
      </button>
    </section>
  );
}

function Risultati({ risposte, onRicomincia }: { risposte: Risposte; onRicomincia: () => void }) {
  const { tratti, attivita, settori } = calcolaRisultati(risposte);
  const [primo, secondo] = tratti;
  const top = attivita.slice(0, 5);
  const topSettori = settori.slice(0, 3);

  return (
    <section className="space-y-12">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Il tuo profilo</p>
        <h1 className="text-3xl font-bold leading-tight">
          {TRATTI[primo[0]].profilo} + {TRATTI[secondo[0]].profilo}
        </h1>
        <p className="text-lg leading-relaxed text-stone-600">
          {TRATTI[primo[0]].descrizione} {TRATTI[secondo[0]].descrizione}
        </p>
        <div className="space-y-2 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
          {tratti.map(([t, v]) => (
            <div key={t} className="grid grid-cols-[9rem_1fr_2.5rem] items-center gap-3 text-sm">
              <span className="text-stone-700">{TRATTI[t].nome}</span>
              <div className="h-2.5 overflow-hidden rounded-full bg-stone-100">
                <div className="h-full rounded-full bg-amber-500" style={{ width: `${Math.round(v * 100)}%` }} />
              </div>
              <span className="text-right tabular-nums text-stone-500">{Math.round(v * 100)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Le attività più adatte a te</p>
        <h2 className="text-2xl font-bold">Cosa potresti fare entro un anno</h2>
        <ol className="space-y-4">
          {top.map((r, i) => (
            <li key={r.attivita.id} className="space-y-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {i + 1}. Settore: {r.attivita.settore}
                  </p>
                  <h3 className="mt-1 text-lg font-bold leading-snug">{r.attivita.nome}</h3>
                </div>
                <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-800">
                  {r.compatibilita}%
                </span>
              </div>
              <p className="text-stone-600">{r.attivita.descrizione}</p>
              <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-3">
                <Dato etichetta="Guadagno a regime" valore={r.attivita.reddito} />
                <Dato etichetta="Formazione" valore={r.attivita.formazione} />
                <Dato etichetta="Forma" valore={NOMI_MODELLO[r.attivita.modello]} />
              </dl>
              <p className="text-sm text-stone-700">
                <strong>Perché a te:</strong> sfrutta la tua {TRATTI[r.motivi[0]].nome.toLowerCase()}
                {r.motivi[1] ? ` e la tua ${TRATTI[r.motivi[1]].nome.toLowerCase()}` : ""}.
              </p>
              {r.avvisi.map((a) => (
                <p key={a} className="text-sm text-amber-800">⚠ {a}</p>
              ))}
              <details className="text-sm">
                <summary className="cursor-pointer font-semibold text-stone-900">Primi passi</summary>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-stone-600">
                  {r.attivita.primiPassi.map((p) => <li key={p}>{p}</li>)}
                </ol>
              </details>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700">Se vuoi fare impresa</p>
        <h2 className="text-2xl font-bold">I settori imprenditoriali per te</h2>
        <div className="space-y-4">
          {topSettori.map((s) => (
            <div key={s.settore} className="space-y-2 rounded-2xl bg-stone-900 p-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-bold">{s.settore}</h3>
                <span className="shrink-0 rounded-full bg-amber-500 px-3 py-1 text-sm font-bold text-stone-900">
                  {s.compatibilita}%
                </span>
              </div>
              <p className="text-stone-300">{s.descrizione}</p>
              <p className="text-sm text-stone-300">
                <strong className="text-white">Idee di impresa:</strong> {[s.attivitaCollegata, ...s.idee].join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-stone-500">
        I guadagni sono indicativi, lordi e riferiti a chi lavora con costanza a tempo pieno, di solito dopo 6–18 mesi di
        attività. Non sono garantiti: dipendono da impegno, zona, mercato e capacità commerciale. Il test è uno strumento
        di orientamento, non una valutazione psicologica.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row print:hidden">
        <button onClick={() => window.print()} className="rounded-xl bg-stone-900 px-6 py-3 font-semibold text-white hover:bg-stone-700">
          Salva o stampa i risultati
        </button>
        <button onClick={onRicomincia} className="rounded-xl border border-stone-300 px-6 py-3 font-semibold hover:border-stone-900">
          Rifai il test
        </button>
      </div>
    </section>
  );
}

const NOMI_MODELLO = {
  provvigioni: "A provvigione",
  freelance: "Libero professionista",
  impresa: "Impresa tua",
} as const;

function Dato({ etichetta, valore }: { etichetta: string; valore: string }) {
  return (
    <div className="rounded-lg bg-stone-50 px-3 py-2">
      <dt className="text-xs text-stone-500">{etichetta}</dt>
      <dd className="font-semibold text-stone-800">{valore}</dd>
    </div>
  );
}
