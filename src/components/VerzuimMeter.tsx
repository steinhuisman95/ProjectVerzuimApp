import type { VerzuimResultaat } from '../types';
import { formatGetal } from '../berekeningen';

interface Props {
  resultaat: VerzuimResultaat;
}

const RISICO_CONFIG = {
  laag: { kleur: '#22c55e', label: 'Laag', bg: 'bg-green-50', tekst: 'text-green-700', ring: 'ring-green-200' },
  gemiddeld: { kleur: '#f59e0b', label: 'Gemiddeld', bg: 'bg-amber-50', tekst: 'text-amber-700', ring: 'ring-amber-200' },
  hoog: { kleur: '#f97316', label: 'Hoog', bg: 'bg-orange-50', tekst: 'text-orange-700', ring: 'ring-orange-200' },
  kritiek: { kleur: '#ef4444', label: 'Kritiek', bg: 'bg-red-50', tekst: 'text-red-700', ring: 'ring-red-200' },
};

export default function VerzuimMeter({ resultaat }: Props) {
  const config = RISICO_CONFIG[resultaat.risicoNiveau];
  const maxVerzuim = 12;
  const percentage = Math.min(resultaat.verzuimpercentage, maxVerzuim);
  const sectorPercentage = Math.min(resultaat.sectorGemiddelde, maxVerzuim);

  // SVG arc berekeningen voor de halve cirkel meter
  const cx = 120;
  const cy = 110;
  const r = 90;
  const startAngle = -180;
  const endAngle = 0;

  function polarToXY(angle: number) {
    const rad = (angle * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  }

  function arcPath(fromAngle: number, toAngle: number) {
    const start = polarToXY(fromAngle);
    const end = polarToXY(toAngle);
    const largeArc = toAngle - fromAngle > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
  }

  const naaldHoek = startAngle + (percentage / maxVerzuim) * 180;
  const naaldEind = polarToXY(naaldHoek);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center">
      <h2 className="text-lg font-semibold text-slate-900 mb-1 self-start">Verzuimmeter</h2>
      <p className="text-xs text-slate-500 self-start mb-4">Maximale schaal: {maxVerzuim}%</p>

      <svg width="240" height="130" viewBox="0 0 240 130">
        {/* Achtergrond boog - grijs */}
        <path
          d={arcPath(startAngle, endAngle)}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="18"
          strokeLinecap="round"
        />
        {/* Groen segment 0-4% */}
        <path
          d={arcPath(startAngle, startAngle + (4 / maxVerzuim) * 180)}
          fill="none"
          stroke="#86efac"
          strokeWidth="18"
        />
        {/* Geel segment 4-6% */}
        <path
          d={arcPath(startAngle + (4 / maxVerzuim) * 180, startAngle + (6 / maxVerzuim) * 180)}
          fill="none"
          stroke="#fcd34d"
          strokeWidth="18"
        />
        {/* Oranje segment 6-8% */}
        <path
          d={arcPath(startAngle + (6 / maxVerzuim) * 180, startAngle + (8 / maxVerzuim) * 180)}
          fill="none"
          stroke="#fb923c"
          strokeWidth="18"
        />
        {/* Rood segment 8-12% */}
        <path
          d={arcPath(startAngle + (8 / maxVerzuim) * 180, endAngle)}
          fill="none"
          stroke="#f87171"
          strokeWidth="18"
        />

        {/* Sector gemiddelde markering */}
        {(() => {
          const sectorHoek = startAngle + (sectorPercentage / maxVerzuim) * 180;
          const sectorPunt = polarToXY(sectorHoek);
          const innerPunt = {
            x: cx + (r - 14) * Math.cos((sectorHoek * Math.PI) / 180),
            y: cy + (r - 14) * Math.sin((sectorHoek * Math.PI) / 180),
          };
          const outerPunt = {
            x: cx + (r + 14) * Math.cos((sectorHoek * Math.PI) / 180),
            y: cy + (r + 14) * Math.sin((sectorHoek * Math.PI) / 180),
          };
          return (
            <>
              <line
                x1={innerPunt.x}
                y1={innerPunt.y}
                x2={outerPunt.x}
                y2={outerPunt.y}
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="3,2"
              />
              <circle cx={sectorPunt.x} cy={sectorPunt.y} r="4" fill="#64748b" />
            </>
          );
        })()}

        {/* Naald */}
        <line
          x1={cx}
          y1={cy}
          x2={naaldEind.x}
          y2={naaldEind.y}
          stroke={config.kleur}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="7" fill={config.kleur} />
        <circle cx={cx} cy={cy} r="3" fill="white" />

        {/* Labels */}
        <text x="22" y="120" fontSize="10" fill="#64748b" textAnchor="middle">0%</text>
        <text x="218" y="120" fontSize="10" fill="#64748b" textAnchor="middle">{maxVerzuim}%</text>
      </svg>

      {/* Percentage weergave */}
      <div className="text-center -mt-2">
        <div className="text-4xl font-bold" style={{ color: config.kleur }}>
          {formatGetal(resultaat.verzuimpercentage)}%
        </div>
        <div className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-sm font-medium ring-1 ${config.bg} ${config.tekst} ${config.ring}`}>
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: config.kleur }} />
          Risico: {config.label}
        </div>
      </div>

      {/* Sector vergelijking */}
      <div className="mt-4 w-full bg-slate-50 rounded-xl p-3 text-sm">
        <div className="flex justify-between items-center">
          <span className="text-slate-600">Sectorgemiddelde</span>
          <span className="font-semibold text-slate-700">{formatGetal(resultaat.sectorGemiddelde)}%</span>
        </div>
        <div className="mt-1.5 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-slate-400 rounded-full" style={{ width: `${Math.min((resultaat.sectorGemiddelde / maxVerzuim) * 100, 100)}%` }} />
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-slate-600">Uw verzuim</span>
          <span className="font-semibold" style={{ color: config.kleur }}>{formatGetal(resultaat.verzuimpercentage)}%</span>
        </div>
        <div className="mt-1.5 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full rounded-full" style={{ width: `${Math.min((resultaat.verzuimpercentage / maxVerzuim) * 100, 100)}%`, backgroundColor: config.kleur }} />
        </div>
      </div>
    </div>
  );
}
