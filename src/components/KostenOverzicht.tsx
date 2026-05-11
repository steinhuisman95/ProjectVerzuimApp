import type { VerzuimResultaat } from '../types';
import { formatEuro, formatGetal } from '../berekeningen';

interface Props {
  resultaat: VerzuimResultaat;
}

function KostenRegel({ label, bedrag, sublabel, accent }: { label: string; bedrag: number; sublabel?: string; accent?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-3 ${accent ? 'border-t-2 border-slate-200 mt-1' : 'border-t border-slate-100'}`}>
      <div>
        <div className={`text-sm font-medium ${accent ? 'text-slate-900 font-semibold' : 'text-slate-700'}`}>{label}</div>
        {sublabel && <div className="text-xs text-slate-500 mt-0.5">{sublabel}</div>}
      </div>
      <div className={`text-right font-semibold tabular-nums ${accent ? 'text-lg text-slate-900' : 'text-slate-800'}`}>
        {formatEuro(bedrag)}
      </div>
    </div>
  );
}

export default function KostenOverzicht({ resultaat }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-1">Verzuimkosten overzicht</h2>
      <p className="text-xs text-slate-500 mb-4">Jaarlijkse kosten op basis van uw invoer</p>

      <KostenRegel
        label="Directe loonkosten"
        bedrag={resultaat.directeKosten}
        sublabel="Doorbetaald loon + werkgeverslasten (125%)"
      />
      <KostenRegel
        label="Indirecte kosten"
        bedrag={resultaat.indirecteKosten}
        sublabel="Vervanging, productiviteitsverlies, begeleiding, re-integratie"
      />
      <KostenRegel
        label="Totale verzuimkosten"
        bedrag={resultaat.totaleKosten}
        accent
      />

      <div className="grid grid-cols-2 gap-3 mt-5">
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="text-xs text-slate-500 mb-1">Kosten per medewerker</div>
          <div className="text-xl font-bold text-slate-900">{formatEuro(resultaat.kostenPerMedewerker)}</div>
          <div className="text-xs text-slate-500 mt-0.5">per jaar</div>
        </div>
        <div className="bg-green-50 rounded-xl p-4 ring-1 ring-green-200">
          <div className="text-xs text-green-700 mb-1">Besparingspotentieel</div>
          <div className="text-xl font-bold text-green-700">{formatEuro(resultaat.besparingspotentieel)}</div>
          <div className="text-xs text-green-600 mt-0.5">bij sectorgemiddeld verzuim</div>
        </div>
      </div>

      <div className="mt-4 bg-blue-50 rounded-xl p-4 ring-1 ring-blue-200">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <div className="text-sm font-medium text-blue-800">Werkdagen verloren</div>
            <div className="text-2xl font-bold text-blue-700 mt-0.5">{formatGetal(resultaat.werkdagenVerloren, 0)} dagen</div>
            <div className="text-xs text-blue-600 mt-0.5">
              ≈ {formatGetal(resultaat.werkdagenVerloren / 5, 1)} weken productie verloren
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
