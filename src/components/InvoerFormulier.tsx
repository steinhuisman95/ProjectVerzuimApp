import type { VerzuimInput } from '../types';
import { SECTOREN } from '../berekeningen';

interface Props {
  invoer: VerzuimInput;
  onChange: (invoer: VerzuimInput) => void;
}

function InputVeld({
  label,
  id,
  value,
  onChange,
  min,
  max,
  prefix,
  suffix,
  help,
}: {
  label: string;
  id: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  prefix?: string;
  suffix?: string;
  help?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      {help && <p className="text-xs text-slate-500">{help}</p>}
      <div className="flex items-center border border-slate-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 bg-white">
        {prefix && (
          <span className="px-3 py-2.5 bg-slate-50 text-slate-500 text-sm border-r border-slate-300">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="flex-1 px-3 py-2.5 text-sm outline-none bg-white text-slate-900"
        />
        {suffix && (
          <span className="px-3 py-2.5 bg-slate-50 text-slate-500 text-sm border-l border-slate-300">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export default function InvoerFormulier({ invoer, onChange }: Props) {
  function update<K extends keyof VerzuimInput>(key: K, value: VerzuimInput[K]) {
    onChange({ ...invoer, [key]: value });
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold text-slate-900 mb-5">Bedrijfsgegevens invoeren</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputVeld
          label="Aantal medewerkers"
          id="medewerkers"
          value={invoer.aantalMedewerkers}
          onChange={(v) => update('aantalMedewerkers', v)}
          min={1}
          max={250}
          suffix="fte"
          help="Totaal aantal FTE in dienst"
        />

        <InputVeld
          label="Gemiddeld bruto maandsalaris"
          id="salaris"
          value={invoer.gemiddeldBrutoMaandsalaris}
          onChange={(v) => update('gemiddeldBrutoMaandsalaris', v)}
          min={0}
          prefix="€"
          help="Inclusief toeslagen, exclusief vakantiegeld"
        />

        <InputVeld
          label="Totaal verzuimdagen (afgelopen jaar)"
          id="verzuimdagen"
          value={invoer.verzuimdagen}
          onChange={(v) => update('verzuimdagen', v)}
          min={0}
          suffix="dagen"
          help="Som van alle ziektedagen van alle medewerkers"
        />

        <InputVeld
          label="Werkdagen per jaar per medewerker"
          id="werkdagen"
          value={invoer.werkdagenPerJaar}
          onChange={(v) => update('werkdagenPerJaar', v)}
          min={100}
          max={260}
          suffix="dagen"
          help="Standaard: 260 dagen (52 weken × 5 dagen)"
        />

        <div className="flex flex-col gap-1 sm:col-span-2">
          <label htmlFor="sector" className="text-sm font-medium text-slate-700">
            Sector
          </label>
          <p className="text-xs text-slate-500">Vergelijk met het gemiddelde in uw branche</p>
          <select
            id="sector"
            value={invoer.sector}
            onChange={(e) => update('sector', e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {SECTOREN.map((s) => (
              <option key={s.naam} value={s.naam}>
                {s.naam} (gemiddeld verzuim: {s.gemiddeldVerzuim.toFixed(1)}%)
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
