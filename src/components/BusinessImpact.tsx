import type { BusinessResultsInputs } from '../types';
import { calcTotalBusinessImpact, formatKZT } from '../calculations';
import { Card, SectionHeader } from './ui';

const Metric = ({ label, value }: { label: string; value: number }) => (
  <div className="flex justify-between text-sm py-1">
    <span className="text-slate-600">{label}</span>
    <span className="font-medium text-slate-900 tabular-nums">{formatKZT(value)}</span>
  </div>
);

const Engine = ({
  title,
  accent,
  metrics,
}: {
  title: string;
  accent: string;
  metrics: { label: string; value: number }[];
}) => (
  <div className="flex-1 min-w-[220px] rounded-lg border border-slate-200 p-4">
    <div className="flex items-center gap-2 mb-2">
      <span className={`w-2 h-2 rounded-full ${accent}`} />
      <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
    </div>
    {metrics.map((m) => (
      <Metric key={m.label} label={m.label} value={m.value} />
    ))}
  </div>
);

export const BusinessImpact = ({ business }: { business: BusinessResultsInputs }) => {
  const total = calcTotalBusinessImpact(business);

  return (
    <Card>
      <SectionHeader title="Экономический эффект департамента" subtitle="Как работа департамента превращается в ₸" />
      <div className="flex flex-wrap gap-4">
        <Engine
          title="Защита выручки"
          accent="bg-blue-500"
          metrics={[
            { label: 'Защищённая выручка', value: business.revenueProtected },
            { label: 'Возвращённая выручка', value: business.recoveredRevenue },
          ]}
        />
        <Engine
          title="Рост за счёт расширения"
          accent="bg-amber-500"
          metrics={[
            { label: 'Выручка от upsell', value: business.upsellRevenue },
            { label: 'Выручка от cross-sell', value: business.crossSellRevenue },
          ]}
        />
        <Engine
          title="Рост за счёт продуктов"
          accent="bg-violet-500"
          metrics={[{ label: 'Выручка от новых продуктов', value: business.productRevenueGenerated }]}
        />
      </div>
      <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between text-base font-semibold text-slate-900">
        <span>Общий экономический эффект</span>
        <span className="tabular-nums">{formatKZT(total)}</span>
      </div>
    </Card>
  );
};
