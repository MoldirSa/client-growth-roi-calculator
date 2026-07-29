import type { DashboardState } from '../types';
import {
  calcManagerMonthlyPayout,
  calcOperationalMonthlyPayout,
  calcNightMonthlyPayout,
  calcManagerQuarterlyPayout,
  calcOperationalQuarterlyPayout,
  calcNightQuarterlyPayout,
  calcManagerAnnualCompensation,
  calcOperationalAnnualCompensation,
  calcNightAnnualCompensation,
  calcTotalMonthlyDepartmentCost,
  calcQuarterlyFullDepartmentCost,
  calcAnnualizedDepartmentCost,
  formatKZT,
} from '../calculations';
import { Card, SectionHeader } from './ui';

const Row = ({ label, value, bold }: { label: string; value: number; bold?: boolean }) => (
  <div
    className={`flex justify-between py-1 text-sm ${
      bold ? 'font-semibold text-slate-900 border-t border-slate-200 mt-1 pt-2' : 'text-slate-600'
    }`}
  >
    <span>{label}</span>
    <span className="tabular-nums">{formatKZT(value)}</span>
  </div>
);

const SubSection = ({
  label,
  accent,
  rows,
  totalLabel,
  total,
}: {
  label: string;
  accent: string;
  rows: { label: string; value: number }[];
  totalLabel: string;
  total: number;
}) => (
  <div className="flex-1 min-w-[200px] rounded-lg border border-slate-200 p-3">
    <div className="flex items-center gap-2 mb-1.5">
      <span className={`w-1.5 h-1.5 rounded-full ${accent}`} />
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span>
    </div>
    {rows.map((r) => (
      <Row key={r.label} label={r.label} value={r.value} />
    ))}
    <Row label={totalLabel} value={total} bold />
  </div>
);

interface RoleCardProps {
  title: string;
  monthlyRows: { label: string; value: number }[];
  monthlyTotal: number;
  quarterlyRows: { label: string; value: number }[];
  quarterlyTotal: number;
  annualSalaryLabel: string;
  annualBonusLabel: string;
  annual: {
    annualSalary: number;
    annualMonthlyBonuses: number;
    annualQuarterlyBonuses: number;
    totalAnnualCompensation: number;
  };
}

const RoleCard = ({
  title,
  monthlyRows,
  monthlyTotal,
  quarterlyRows,
  quarterlyTotal,
  annualSalaryLabel,
  annualBonusLabel,
  annual,
}: RoleCardProps) => (
  <Card>
    <h3 className="text-base font-semibold text-slate-800 mb-3">{title}</h3>
    <div className="flex flex-wrap gap-3">
      <SubSection label="Ежемесячно" accent="bg-blue-500" rows={monthlyRows} totalLabel="Итого за месяц" total={monthlyTotal} />
      <SubSection
        label="Квартально"
        accent="bg-amber-500"
        rows={quarterlyRows}
        totalLabel="Итого за квартал"
        total={quarterlyTotal}
      />
      <SubSection
        label="В год"
        accent="bg-emerald-600"
        rows={[
          { label: annualSalaryLabel, value: annual.annualSalary },
          { label: annualBonusLabel, value: annual.annualMonthlyBonuses },
          { label: 'Годовые квартальные бонусы', value: annual.annualQuarterlyBonuses },
        ]}
        totalLabel="Итого годовая компенсация"
        total={annual.totalAnnualCompensation}
      />
    </div>
  </Card>
);

export const AnnualCompensation = ({ state }: { state: DashboardState }) => {
  const managerMonthly = calcManagerMonthlyPayout(state);
  const opMonthly = calcOperationalMonthlyPayout(state);
  const nightMonthly = calcNightMonthlyPayout(state);

  const managerQuarterly = calcManagerQuarterlyPayout(state);
  const opQuarterly = calcOperationalQuarterlyPayout(state);
  const nightQuarterly = calcNightQuarterlyPayout(state);

  const managerAnnual = calcManagerAnnualCompensation(state);
  const opAnnual = calcOperationalAnnualCompensation(state);
  const nightAnnual = calcNightAnnualCompensation(state);

  const monthlyDeptCost = calcTotalMonthlyDepartmentCost(state);
  const quarterlyDeptCost = calcQuarterlyFullDepartmentCost(state);
  const annualDeptCost = calcAnnualizedDepartmentCost(state);

  return (
    <div className="space-y-4">
      <div>
        <SectionHeader title="Годовая компенсация" subtitle="Сколько стоит каждая роль в месяц, квартал и год" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Стоимость департамента в месяц</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums">{formatKZT(monthlyDeptCost)}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Стоимость департамента в квартал</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums">{formatKZT(quarterlyDeptCost)}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Стоимость департамента в год</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums">{formatKZT(annualDeptCost)}</div>
          </Card>
        </div>
      </div>

      <RoleCard
        title="Руководитель направления"
        monthlyRows={[
          { label: 'Оклад', value: managerMonthly.salary },
          { label: 'Бонус SLA', value: managerMonthly.slaBonus },
          { label: 'Бонус за внедрение продуктов', value: managerMonthly.extra },
        ]}
        monthlyTotal={managerMonthly.total}
        quarterlyRows={[
          { label: 'Бонус NRR', value: managerQuarterly.nrrBonus },
          { label: 'Бонус NPS', value: managerQuarterly.npsBonus },
          { label: 'Продажи + доля от продуктов', value: managerQuarterly.extra },
        ]}
        quarterlyTotal={managerQuarterly.total}
        annualSalaryLabel="Годовой оклад"
        annualBonusLabel="Годовые ежемесячные бонусы"
        annual={managerAnnual}
      />

      <RoleCard
        title="Операционный аккаунт-менеджер"
        monthlyRows={[
          { label: 'Оклад', value: opMonthly.salary },
          { label: 'Бонус SLA', value: opMonthly.slaBonus },
        ]}
        monthlyTotal={opMonthly.total}
        quarterlyRows={[
          { label: 'Бонус NRR', value: opQuarterly.nrrBonus },
          { label: 'Бонус NPS', value: opQuarterly.npsBonus },
        ]}
        quarterlyTotal={opQuarterly.total}
        annualSalaryLabel="Годовой оклад"
        annualBonusLabel="Годовые бонусы SLA"
        annual={opAnnual}
      />

      <RoleCard
        title="Ночная поддержка"
        monthlyRows={[
          { label: 'Оклад', value: nightMonthly.salary },
          { label: 'Бонус SLA', value: nightMonthly.slaBonus },
        ]}
        monthlyTotal={nightMonthly.total}
        quarterlyRows={[
          { label: 'Бонус NRR', value: nightQuarterly.nrrBonus },
          { label: 'Бонус NPS', value: nightQuarterly.npsBonus },
        ]}
        quarterlyTotal={nightQuarterly.total}
        annualSalaryLabel="Годовой оклад"
        annualBonusLabel="Годовые бонусы SLA"
        annual={nightAnnual}
      />
    </div>
  );
};
