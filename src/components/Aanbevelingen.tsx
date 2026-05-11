import type { VerzuimResultaat } from '../types';

interface Props {
  resultaat: VerzuimResultaat;
}

const ICONEN = [
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
];

const RISICO_TEKST = {
  laag: { kleur: 'text-green-700', bg: 'bg-green-50', ring: 'ring-green-200', label: 'Goed gedaan!' },
  gemiddeld: { kleur: 'text-amber-700', bg: 'bg-amber-50', ring: 'ring-amber-200', label: 'Er is ruimte voor verbetering' },
  hoog: { kleur: 'text-orange-700', bg: 'bg-orange-50', ring: 'ring-orange-200', label: 'Aandacht vereist' },
  kritiek: { kleur: 'text-red-700', bg: 'bg-red-50', ring: 'ring-red-200', label: 'Directe actie nodig' },
};

export default function Aanbevelingen({ resultaat }: Props) {
  const config = RISICO_TEKST[resultaat.risicoNiveau];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">Aanbevelingen</h2>
      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ring-1 mb-5 ${config.bg} ${config.kleur} ${config.ring}`}>
        {config.label}
      </div>

      <div className="flex flex-col gap-3">
        {resultaat.aanbevelingen.map((aanbeveling, i) => (
          <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 ring-1 ring-slate-100">
            <div className="w-7 h-7 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              {ICONEN[i % ICONEN.length]}
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{aanbeveling}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 p-4 bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Wettelijke verplichtingen MKB</div>
        <ul className="text-xs text-slate-600 space-y-1.5">
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            Loondoorbetaling bij ziekte: minimaal 70% van het loon (jaar 1 en 2)
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            Verzuimregistratie en re-integratiedossier bijhouden
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            Poortwachter: Plan van Aanpak na 6 weken ziekte opstellen
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-500 mt-0.5">•</span>
            Aansluiting bij Arbodienst verplicht voor bedrijven {'>'} 25 medewerkers
          </li>
        </ul>
      </div>
    </div>
  );
}
