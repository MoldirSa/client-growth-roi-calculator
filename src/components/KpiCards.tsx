import type { ExecutiveSnapshot } from '../calculations';
import { formatKZT, formatPercent } from '../calculations';

interface KpiCardsProps {
  snapshot: ExecutiveSnapshot;
}

interface KpiCardDef {
  label: string;
  value: string;
  tone: 'neutral' | 'good' | 'bad';
  hint?: string;
}

const toneClasses: Record<KpiCardDef['tone'], string> = {
  neutral: 'text-slate-900',
  good: 'text-emerald-600',
  bad: 'text-rose-600',
};

export const KpiCards = ({ snapshot }: KpiCardsProps) => {
  const cards: KpiCardDef[] = [
    { label: 'NRR', value: formatPercent(snapshot.nrr, 1), tone: snapshot.nrr >= 100 ? 'good' : 'bad' },
    { label: 'NPS', value: snapshot.nps.toFixed(0), tone: snapshot.nps >= 0 ? 'good' : 'bad' },
    { label: 'SLA', value: formatPercent(snapshot.slaPercent, 1), tone: snapshot.slaPercent >= 95 ? 'good' : 'bad' },
    { label: 'Общий экономический эффект', value: formatKZT(snapshot.totalBusinessImpact), tone: 'neutral' },
    { label: 'Стоимость департамента (квартал)', value: formatKZT(snapshot.quarterlyFullDepartmentCost), tone: 'neutral' },
    { label: 'ROI', value: formatPercent(snapshot.roi, 0), tone: snapshot.roi >= 0 ? 'good' : 'bad' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-xl border border-slate-200 shadow-sm px-4 py-4 flex flex-col gap-1"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{card.label}</span>
          <span className={`text-xl font-semibold tabular-nums ${toneClasses[card.tone]}`}>{card.value}</span>
        </div>
      ))}
    </div>
  );
};
