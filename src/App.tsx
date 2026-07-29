import { useMemo, useState } from 'react';
import type { AllocationSet, DashboardState } from './types';
import { createInitialState } from './sampleData';
import { allocationSum, buildExecutiveSnapshot, calcNRR, calcNPS, formatKZT } from './calculations';
import { Card, SectionHeader, NumberField, PercentField } from './components/ui';
import { KpiCards } from './components/KpiCards';
import { SalesConstructor } from './components/SalesConstructor';
import { ProductConstructor } from './components/ProductConstructor';
import { PayoutSummary } from './components/PayoutSummary';
import { AnnualCompensation } from './components/AnnualCompensation';
import { BusinessImpact } from './components/BusinessImpact';
import { ExecutiveSummary } from './components/ExecutiveSummary';

const AllocationRow = ({
  label,
  allocation,
  onChange,
}: {
  label: string;
  allocation: AllocationSet;
  onChange: (next: AllocationSet) => void;
}) => {
  const sum = allocationSum(allocation);
  const isValid = sum === 100;
  return (
    <div className="border border-slate-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700">{label}</h3>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${isValid ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
          {sum}% {isValid ? '' : '⚠ должно быть 100%'}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <PercentField label="Руководитель направления" value={allocation.manager} onChange={(v) => onChange({ ...allocation, manager: v })} />
        <PercentField
          label="Операционный аккаунт-менеджер"
          value={allocation.operational}
          onChange={(v) => onChange({ ...allocation, operational: v })}
        />
        <PercentField label="Ночная поддержка" value={allocation.night} onChange={(v) => onChange({ ...allocation, night: v })} />
      </div>
    </div>
  );
};

function App() {
  const [state, setState] = useState<DashboardState>(() => createInitialState());

  const snapshot = useMemo(() => buildExecutiveSnapshot(state), [state]);
  const nrr = useMemo(() => calcNRR(state.business), [state.business]);
  const nps = useMemo(() => calcNPS(state.business), [state.business]);

  const update = <K extends keyof DashboardState>(key: K, patch: Partial<DashboardState[K]>) => {
    setState((prev) => ({ ...prev, [key]: { ...prev[key], ...patch } }));
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Калькулятор ROI и мотивации департамента клиентского роста
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">Модель для презентации CEO — все суммы в тенге (₸), пересчёт мгновенный</p>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 mt-6 space-y-6">
        <KpiCards snapshot={snapshot} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Общий экономический эффект</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums">{formatKZT(snapshot.totalBusinessImpact)}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Квартальная стоимость департамента</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums">{formatKZT(snapshot.quarterlyFullDepartmentCost)}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">Чистая добавленная стоимость</div>
            <div className={`text-lg font-semibold tabular-nums ${snapshot.netValueCreated >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {formatKZT(snapshot.netValueCreated)}
            </div>
          </Card>
          <Card className="!p-4">
            <div className="text-xs uppercase tracking-wide text-slate-400 mb-1">ROI</div>
            <div className={`text-lg font-semibold tabular-nums ${snapshot.roi >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {snapshot.roi.toFixed(0)}%
            </div>
          </Card>
        </div>

        <ExecutiveSummary business={state.business} snapshot={snapshot} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card>
            <SectionHeader title="A. Параметры департамента" subtitle="Ежемесячные оклады" />
            <div className="space-y-3">
              <NumberField
                label="Оклад руководителя (в месяц)"
                value={state.department.managerSalary}
                onChange={(v) => update('department', { managerSalary: v })}
                suffix="₸"
              />
              <NumberField
                label="Оклад операционного аккаунт-менеджера (в месяц)"
                value={state.department.operationalSalary}
                onChange={(v) => update('department', { operationalSalary: v })}
                suffix="₸"
              />
              <NumberField
                label="Оклад ночной поддержки (в месяц)"
                value={state.department.nightSalary}
                onChange={(v) => update('department', { nightSalary: v })}
                suffix="₸"
              />
            </div>
          </Card>

          <Card>
            <SectionHeader title="B. Ежемесячные бонусные фонды" />
            <div className="space-y-3">
              <NumberField
                label="Ежемесячный фонд SLA"
                value={state.monthlyPools.slaMonthlyFund}
                onChange={(v) => update('monthlyPools', { slaMonthlyFund: v })}
                suffix="₸"
              />
            </div>
          </Card>

          <Card>
            <SectionHeader title="C. Квартальные бонусные фонды" />
            <div className="space-y-3">
              <NumberField
                label="Квартальный фонд NRR"
                value={state.quarterlyPools.nrrQuarterlyFund}
                onChange={(v) => update('quarterlyPools', { nrrQuarterlyFund: v })}
                suffix="₸"
              />
              <NumberField
                label="Квартальный фонд NPS"
                value={state.quarterlyPools.npsQuarterlyFund}
                onChange={(v) => update('quarterlyPools', { npsQuarterlyFund: v })}
                suffix="₸"
              />
            </div>
          </Card>
        </div>

        <Card>
          <SectionHeader title="D. Распределение фондов" subtitle="Сумма процентов по каждому фонду должна быть равна 100%" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AllocationRow
              label="Распределение NRR"
              allocation={state.allocation.nrr}
              onChange={(next) => setState((prev) => ({ ...prev, allocation: { ...prev.allocation, nrr: next } }))}
            />
            <AllocationRow
              label="Распределение NPS"
              allocation={state.allocation.nps}
              onChange={(next) => setState((prev) => ({ ...prev, allocation: { ...prev.allocation, nps: next } }))}
            />
            <AllocationRow
              label="Распределение SLA"
              allocation={state.allocation.sla}
              onChange={(next) => setState((prev) => ({ ...prev, allocation: { ...prev.allocation, sla: next } }))}
            />
          </div>
        </Card>

        <SalesConstructor rows={state.sales} onChange={(rows) => setState((prev) => ({ ...prev, sales: rows }))} />

        <ProductConstructor rows={state.products} onChange={(rows) => setState((prev) => ({ ...prev, products: rows }))} />

        <Card>
          <SectionHeader title="G. Бизнес-показатели" subtitle={`NRR = ${nrr.toFixed(1)}% · NPS = ${nps.toFixed(0)}`} />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <NumberField label="MRR на начало периода" value={state.business.startingMRR} onChange={(v) => update('business', { startingMRR: v })} suffix="₸" />
            <NumberField label="MRR на конец периода" value={state.business.endingMRR} onChange={(v) => update('business', { endingMRR: v })} suffix="₸" />
            <NumberField label="Отток выручки" value={state.business.revenueChurn} onChange={(v) => update('business', { revenueChurn: v })} suffix="₸" />
            <NumberField label="Выручка от upsell" value={state.business.upsellRevenue} onChange={(v) => update('business', { upsellRevenue: v })} suffix="₸" />
            <NumberField label="Выручка от cross-sell" value={state.business.crossSellRevenue} onChange={(v) => update('business', { crossSellRevenue: v })} suffix="₸" />
            <NumberField label="Возвращённая выручка" value={state.business.recoveredRevenue} onChange={(v) => update('business', { recoveredRevenue: v })} suffix="₸" />
            <NumberField
              label="Выручка от новых продуктов"
              value={state.business.productRevenueGenerated}
              onChange={(v) => update('business', { productRevenueGenerated: v })}
              suffix="₸"
            />
            <NumberField label="Защищённая выручка" value={state.business.revenueProtected} onChange={(v) => update('business', { revenueProtected: v })} suffix="₸" />
            <PercentField label="SLA %" value={state.business.slaPercent} onChange={(v) => update('business', { slaPercent: v })} />
            <NumberField label="Промоутеры" value={state.business.promoters} onChange={(v) => update('business', { promoters: v })} />
            <NumberField label="Нейтралы" value={state.business.passives} onChange={(v) => update('business', { passives: v })} />
            <NumberField label="Критики" value={state.business.detractors} onChange={(v) => update('business', { detractors: v })} />
          </div>
        </Card>

        <PayoutSummary state={state} />

        <AnnualCompensation state={state} />

        <BusinessImpact business={state.business} />
      </main>
    </div>
  );
}

export default App;
