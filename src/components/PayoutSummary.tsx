import type { DashboardState } from '../types';
import {
  calcManagerMonthlyPayout,
  calcOperationalMonthlyPayout,
  calcNightMonthlyPayout,
  calcTotalMonthlyDepartmentCost,
  calcManagerQuarterlyPayout,
  calcOperationalQuarterlyPayout,
  calcNightQuarterlyPayout,
  calcTotalQuarterlyMotivationCost,
  formatKZT,
} from '../calculations';
import { Card, SectionHeader } from './ui';

const Row = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
  <div className={`flex justify-between py-1 text-sm ${bold ? 'font-semibold text-slate-900 border-t border-slate-200 mt-1 pt-2' : 'text-slate-600'}`}>
    <span>{label}</span>
    <span className="tabular-nums">{value}</span>
  </div>
);

const RoleBlock = ({
  title,
  rows,
  total,
}: {
  title: string;
  rows: { label: string; value: number }[];
  total: number;
}) => (
  <div className="flex-1 min-w-[220px]">
    <h3 className="text-sm font-semibold text-slate-700 mb-2">{title}</h3>
    {rows.map((r) => (
      <Row key={r.label} label={r.label} value={formatKZT(r.value)} />
    ))}
    <Row label="Итого" value={formatKZT(total)} bold />
  </div>
);

export const PayoutSummary = ({ state }: { state: DashboardState }) => {
  const managerMonthly = calcManagerMonthlyPayout(state);
  const opMonthly = calcOperationalMonthlyPayout(state);
  const nightMonthly = calcNightMonthlyPayout(state);
  const totalMonthly = calcTotalMonthlyDepartmentCost(state);

  const managerQuarterly = calcManagerQuarterlyPayout(state);
  const opQuarterly = calcOperationalQuarterlyPayout(state);
  const nightQuarterly = calcNightQuarterlyPayout(state);
  const totalQuarterly = calcTotalQuarterlyMotivationCost(state);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <SectionHeader title="Сводка ежемесячных выплат" />
        <div className="flex flex-wrap gap-6">
          <RoleBlock
            title="Руководитель направления"
            rows={[
              { label: 'Оклад', value: managerMonthly.salary },
              { label: 'Бонус SLA', value: managerMonthly.slaBonus },
              { label: 'Бонус за внедрение продуктов', value: managerMonthly.extra },
            ]}
            total={managerMonthly.total}
          />
          <RoleBlock
            title="Операционный аккаунт-менеджер"
            rows={[
              { label: 'Оклад', value: opMonthly.salary },
              { label: 'Бонус SLA', value: opMonthly.slaBonus },
            ]}
            total={opMonthly.total}
          />
          <RoleBlock
            title="Ночная поддержка"
            rows={[
              { label: 'Оклад', value: nightMonthly.salary },
              { label: 'Бонус SLA', value: nightMonthly.slaBonus },
            ]}
            total={nightMonthly.total}
          />
        </div>
        <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between text-base font-semibold text-slate-900">
          <span>Итого ежемесячная стоимость департамента</span>
          <span className="tabular-nums">{formatKZT(totalMonthly)}</span>
        </div>
      </Card>

      <Card>
        <SectionHeader title="Сводка квартальных выплат" />
        <div className="flex flex-wrap gap-6">
          <RoleBlock
            title="Руководитель направления"
            rows={[
              { label: 'Бонус NRR', value: managerQuarterly.nrrBonus },
              { label: 'Бонус NPS', value: managerQuarterly.npsBonus },
              { label: 'Продажи + доля от продуктов', value: managerQuarterly.extra },
            ]}
            total={managerQuarterly.total}
          />
          <RoleBlock
            title="Операционный аккаунт-менеджер"
            rows={[
              { label: 'Бонус NRR', value: opQuarterly.nrrBonus },
              { label: 'Бонус NPS', value: opQuarterly.npsBonus },
            ]}
            total={opQuarterly.total}
          />
          <RoleBlock
            title="Ночная поддержка"
            rows={[
              { label: 'Бонус NRR', value: nightQuarterly.nrrBonus },
              { label: 'Бонус NPS', value: nightQuarterly.npsBonus },
            ]}
            total={nightQuarterly.total}
          />
        </div>
        <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between text-base font-semibold text-slate-900">
          <span>Итого квартальная стоимость мотивации</span>
          <span className="tabular-nums">{formatKZT(totalQuarterly)}</span>
        </div>
      </Card>
    </div>
  );
};
