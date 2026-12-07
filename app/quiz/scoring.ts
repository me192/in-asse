import {
  ATTIVITA,
  DOMANDE,
  SETTORI,
  TRATTI,
  type Attivita,
  type Pesi,
  type Tratto,
} from "./data";

// Risposte: per le domande a scala il valore 1–5, per le scelte l'indice dell'opzione,
// per i vincoli il valore dell'opzione scelta.
export type Risposte = Record<string, number | string>;

const ELENCO_TRATTI = Object.keys(TRATTI) as Tratto[];
const LIVELLO_CAPITALE = { basso: 0, medio: 1, alto: 2 } as const;

function aggiungi(acc: Record<Tratto, number>, pesi: Pesi, fattore: number) {
  for (const [t, w] of Object.entries(pesi) as [Tratto, number][]) {
    acc[t] += w * fattore;
  }
}

function zero(): Record<Tratto, number> {
  return Object.fromEntries(ELENCO_TRATTI.map((t) => [t, 0])) as Record<Tratto, number>;
}

/** Profilo dei tratti, ogni valore tra 0 e 1. */
export function calcolaProfilo(risposte: Risposte): Record<Tratto, number> {
  const punti = zero();
  const massimo = zero();

  for (const d of DOMANDE) {
    if (d.tipo === "scala") {
      for (const [t, w] of Object.entries(d.pesi) as [Tratto, number][]) {
        if (w > 0) massimo[t] += w;
      }
      const v = risposte[d.id];
      if (typeof v === "number") aggiungi(punti, d.pesi, (v - 1) / 4);
    } else if (d.tipo === "scelta") {
      for (const t of ELENCO_TRATTI) {
        massimo[t] += Math.max(0, ...d.opzioni.map((o) => o.pesi[t] ?? 0));
      }
      const i = risposte[d.id];
      if (typeof i === "number") aggiungi(punti, d.opzioni[i].pesi, 1);
    }
  }

  const profilo = zero();
  for (const t of ELENCO_TRATTI) {
    profilo[t] = massimo[t] > 0 ? Math.min(1, Math.max(0, punti[t] / massimo[t])) : 0;
  }
  return profilo;
}

export type Risultato = {
  attivita: Attivita;
  compatibilita: number; // 0–100
  motivi: Tratto[];
  avvisi: string[];
};

function valuta(a: Attivita, profilo: Record<Tratto, number>, risposte: Risposte): Risultato {
  const voci = Object.entries(a.pesi) as [Tratto, number][];
  const totalePesi = voci.reduce((s, [, w]) => s + w, 0);
  let punteggio = voci.reduce((s, [t, w]) => s + w * profilo[t], 0) / totalePesi;

  // Un tratto fondamentale molto basso pesa di più.
  for (const [t, w] of voci) {
    if (w >= 0.8 && profilo[t] < 0.35) punteggio *= 0.85;
  }

  const avvisi: string[] = [];
  const capitale = risposte.capitale as keyof typeof LIVELLO_CAPITALE | undefined;
  if (capitale) {
    const scarto = LIVELLO_CAPITALE[a.capitale] - LIVELLO_CAPITALE[capitale];
    if (scarto === 1) {
      punteggio *= 0.88;
      avvisi.push("Richiede più capitale di quello che hai indicato: valuta un socio o di partire in piccolo.");
    } else if (scarto === 2) {
      punteggio *= 0.7;
      avvisi.push("Richiede un investimento iniziale importante (oltre 15.000 €).");
    }
  }

  const modalita = risposte.modalita;
  if (modalita === "online" && a.modalita === "territorio") {
    punteggio *= 0.82;
    avvisi.push("Si lavora soprattutto in presenza, non da remoto.");
  } else if (modalita === "territorio" && a.modalita === "online") {
    punteggio *= 0.9;
  }

  const modello = risposte.modello;
  if (modello && modello !== "indifferente") {
    punteggio *= modello === a.modello ? 1.08 : 0.93;
  }

  if (risposte.tempo === "parttime" && a.modello === "impresa" && a.capitale !== "basso") {
    punteggio *= 0.9;
    avvisi.push("Per partire bene richiede un impegno vicino al tempo pieno.");
  }

  const motivi = voci
    .map(([t, w]) => [t, w * profilo[t]] as const)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 2)
    .map(([t]) => t);

  return {
    attivita: a,
    compatibilita: Math.round(Math.min(1, punteggio) * 100),
    motivi,
    avvisi,
  };
}

export type RisultatoSettore = {
  settore: string;
  compatibilita: number;
  descrizione: string;
  idee: string[];
  attivitaCollegata: string;
};

export function calcolaRisultati(risposte: Risposte) {
  const profilo = calcolaProfilo(risposte);
  const attivita = ATTIVITA.map((a) => valuta(a, profilo, risposte)).sort(
    (x, y) => y.compatibilita - x.compatibilita,
  );

  // Settori imprenditoriali: miglior attività in proprio (impresa o libera professione) per settore.
  const migliori = new Map<string, Risultato>();
  for (const r of attivita) {
    if (r.attivita.modello === "provvigioni") continue;
    if (!migliori.has(r.attivita.settore)) migliori.set(r.attivita.settore, r);
  }
  const settori: RisultatoSettore[] = [...migliori.entries()]
    .map(([settore, r]) => ({
      settore,
      compatibilita: r.compatibilita,
      descrizione: SETTORI[settore]?.descrizione ?? "",
      idee: SETTORI[settore]?.idee ?? [],
      attivitaCollegata: r.attivita.nome,
    }))
    .sort((x, y) => y.compatibilita - x.compatibilita);

  const tratti = (Object.entries(profilo) as [Tratto, number][]).sort((x, y) => y[1] - x[1]);

  return { profilo, tratti, attivita, settori };
}
