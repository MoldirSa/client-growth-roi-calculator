import type { BusinessResultsInputs } from '../types';
import type { ExecutiveSnapshot } from '../calculations';
import { formatKZT } from '../calculations';
import { Card } from './ui';

interface ExecutiveSummaryProps {
  business: BusinessResultsInputs;
  snapshot: ExecutiveSnapshot;
}

export const ExecutiveSummary = ({ business, snapshot }: ExecutiveSummaryProps) => {
  const roiSign = snapshot.roi >= 0 ? '+' : '';

  return (
    <Card tone="dark">
      <h2 className="text-lg font-semibold text-white tracking-tight mb-4">Резюме для CEO</h2>
      <div className="text-slate-100 text-[15px] leading-relaxed space-y-3">
        <p>Клиентский департамент за квартал:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-200">
          <li>сохранил {formatKZT(business.revenueProtected)} выручки;</li>
          <li>вернул {formatKZT(business.recoveredRevenue)} выручки;</li>
          <li>
            создал {formatKZT(business.upsellRevenue + business.crossSellRevenue)} через upsell/cross-sell;
          </li>
          <li>создал {formatKZT(business.productRevenueGenerated)} через новые продукты.</li>
        </ul>
        <p>
          Общий финансовый эффект: <span className="font-semibold">{formatKZT(snapshot.totalBusinessImpact)}</span>.
          <br />
          Квартальная стоимость департамента:{' '}
          <span className="font-semibold">{formatKZT(snapshot.quarterlyFullDepartmentCost)}</span>.
          <br />
          Чистая добавленная стоимость:{' '}
          <span className="font-semibold">{formatKZT(snapshot.netValueCreated)}</span>.
          <br />
          ROI: <span className="font-semibold">{roiSign}{snapshot.roi.toFixed(0)}%</span>.
        </p>
        <p className="text-emerald-300 font-medium">
          Каждый 1 ₸, вложенный в клиентский департамент, принес {snapshot.valueMultiplier.toFixed(2)} ₸
          экономического эффекта.
        </p>
      </div>
    </Card>
  );
};
