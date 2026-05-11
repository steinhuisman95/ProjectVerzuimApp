import { useState, useMemo } from 'react';
import type { VerzuimInput } from './types';
import { berekenVerzuim, SECTOREN } from './berekeningen';
import InvoerFormulier from './components/InvoerFormulier';
import VerzuimMeter from './components/VerzuimMeter';
import KostenOverzicht from './components/KostenOverzicht';
import Aanbevelingen from './components/Aanbevelingen';
import './index.css';

const STANDAARD_INVOER: VerzuimInput = {
  aantalMedewerkers: 25,
  gemiddeldBrutoMaandsalaris: 3200,
  verzuimdagen: 325,
  werkdagenPerJaar: 260,
  sector: SECTOREN[0].naam,
};

export default function App() {
  const [invoer, setInvoer] = useState<VerzuimInput>(STANDAARD_INVOER);

  const resultaat = useMemo(() => berekenVerzuim(invoer), [invoer]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-none">Verzuimcalculator MKB</h1>
            <p className="text-xs text-slate-500 mt-0.5">Bereken de impact van ziekteverzuim op uw bedrijf</p>
          </div>
          <div className="ml-auto hidden sm:flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full ring-1 ring-blue-200">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Voor het MKB
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Introductie */}
        <div className="mb-6 p-4 bg-blue-600 text-white rounded-2xl">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 mt-0.5 flex-shrink-0 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium">Hoe werkt deze calculator?</p>
              <p className="text-sm opacity-80 mt-0.5">
                Vul uw bedrijfsgegevens in. De calculator berekent direct uw verzuimpercentage, de totale kosten en vergelijkt uw situatie met het sectorgemiddelde. Alle resultaten worden live bijgewerkt.
              </p>
            </div>
          </div>
        </div>

        {/* Formulier */}
        <div className="mb-6">
          <InvoerFormulier invoer={invoer} onChange={setInvoer} />
        </div>

        {/* Resultaten */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <VerzuimMeter resultaat={resultaat} />
          <KostenOverzicht resultaat={resultaat} />
        </div>

        <Aanbevelingen resultaat={resultaat} />
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-xs text-slate-500">
          <p>Deze calculator geeft een indicatie op basis van gemiddelden. Raadpleeg een HR-adviseur of arbodienst voor persoonlijk advies.</p>
          <p className="mt-1">Sectorgemiddelden gebaseerd op CBS/TNO data. Indirecte kosten geschat op 1,5× directe kosten (gangbaar in de literatuur).</p>
        </div>
      </footer>
    </div>
  );
}
