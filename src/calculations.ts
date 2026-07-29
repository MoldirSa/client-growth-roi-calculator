import type {
  DashboardState,
  SaleTypeRow,
  ProductRow,
  AllocationSet,
  BusinessResultsInputs,
} from './types';

/**
 * Pure calculation engine for the Client Growth Department ROI model.
 * No React, no side effects — every function takes explicit inputs and
 * returns explicit outputs, mirroring how a backend service layer would
 * be structured.
 */

export const allocationSum = (a: AllocationSet): number =>
  a.manager + a.operational + a.night;

export const shareOf = (fund: number, percent: number): number =>
  (fund * percent) / 100;

// ---------- Sales Incentive Constructor ----------

export const calcSalePayout = (row: SaleTypeRow): number =>
  (row.revenue * row.commissionPercent) / 100;

export const calcTotalSalesIncentive = (rows: SaleTypeRow[]): number =>
  rows.reduce((sum, row) => sum + calcSalePayout(row), 0);

// ---------- Product Incentive Constructor ----------

export const calcProductMonthlyPayout = (row: ProductRow): number =>
  row.monthlyImplementationBonus;

export const calcProductQuarterlyPayout = (row: ProductRow): number =>
  (row.quarterlyProductRevenue * row.revenueSharePercent) / 100;

export const calcTotalMonthlyProductBonus = (rows: ProductRow[]): number =>
  rows.reduce((sum, row) => sum + calcProductMonthlyPayout(row), 0);

export const calcTotalQuarterlyProductShare = (rows: ProductRow[]): number =>
  rows.reduce((sum, row) => sum + calcProductQuarterlyPayout(row), 0);

// ---------- Business Results ----------

export const calcNRR = (b: BusinessResultsInputs): number => {
  if (b.startingMRR === 0) return 0;
  return (
    ((b.startingMRR - b.revenueChurn + b.upsellRevenue + b.crossSellRevenue + b.recoveredRevenue) /
      b.startingMRR) *
    100
  );
};

export const calcNPS = (b: BusinessResultsInputs): number => {
  const total = b.promoters + b.passives + b.detractors;
  if (total === 0) return 0;
  const promoterPct = (b.promoters / total) * 100;
  const detractorPct = (b.detractors / total) * 100;
  return promoterPct - detractorPct;
};

export const calcTotalBusinessImpact = (b: BusinessResultsInputs): number =>
  b.revenueProtected + b.recoveredRevenue + b.upsellRevenue + b.crossSellRevenue + b.productRevenueGenerated;

// ---------- Monthly Payout Summary ----------

export interface MonthlyPayoutBreakdown {
  salary: number;
  slaBonus: number;
  extra: number;
  total: number;
}

export const calcManagerMonthlyPayout = (state: DashboardState): MonthlyPayoutBreakdown => {
  const salary = state.department.managerSalary;
  const slaBonus = shareOf(state.monthlyPools.slaMonthlyFund, state.allocation.sla.manager);
  const extra = calcTotalMonthlyProductBonus(state.products);
  return { salary, slaBonus, extra, total: salary + slaBonus + extra };
};

export const calcOperationalMonthlyPayout = (state: DashboardState): MonthlyPayoutBreakdown => {
  const salary = state.department.operationalSalary;
  const slaBonus = shareOf(state.monthlyPools.slaMonthlyFund, state.allocation.sla.operational);
  return { salary, slaBonus, extra: 0, total: salary + slaBonus };
};

export const calcNightMonthlyPayout = (state: DashboardState): MonthlyPayoutBreakdown => {
  const salary = state.department.nightSalary;
  const slaBonus = shareOf(state.monthlyPools.slaMonthlyFund, state.allocation.sla.night);
  return { salary, slaBonus, extra: 0, total: salary + slaBonus };
};

export const calcTotalMonthlyDepartmentCost = (state: DashboardState): number =>
  calcManagerMonthlyPayout(state).total +
  calcOperationalMonthlyPayout(state).total +
  calcNightMonthlyPayout(state).total;

// ---------- Quarterly Payout Summary ----------

export interface QuarterlyPayoutBreakdown {
  nrrBonus: number;
  npsBonus: number;
  extra: number;
  total: number;
}

export const calcManagerQuarterlyPayout = (state: DashboardState): QuarterlyPayoutBreakdown => {
  const nrrBonus = shareOf(state.quarterlyPools.nrrQuarterlyFund, state.allocation.nrr.manager);
  const npsBonus = shareOf(state.quarterlyPools.npsQuarterlyFund, state.allocation.nps.manager);
  const extra = calcTotalSalesIncentive(state.sales) + calcTotalQuarterlyProductShare(state.products);
  return { nrrBonus, npsBonus, extra, total: nrrBonus + npsBonus + extra };
};

export const calcOperationalQuarterlyPayout = (state: DashboardState): QuarterlyPayoutBreakdown => {
  const nrrBonus = shareOf(state.quarterlyPools.nrrQuarterlyFund, state.allocation.nrr.operational);
  const npsBonus = shareOf(state.quarterlyPools.npsQuarterlyFund, state.allocation.nps.operational);
  return { nrrBonus, npsBonus, extra: 0, total: nrrBonus + npsBonus };
};

export const calcNightQuarterlyPayout = (state: DashboardState): QuarterlyPayoutBreakdown => {
  const nrrBonus = shareOf(state.quarterlyPools.nrrQuarterlyFund, state.allocation.nrr.night);
  const npsBonus = shareOf(state.quarterlyPools.npsQuarterlyFund, state.allocation.nps.night);
  return { nrrBonus, npsBonus, extra: 0, total: nrrBonus + npsBonus };
};

export const calcTotalQuarterlyMotivationCost = (state: DashboardState): number =>
  calcManagerQuarterlyPayout(state).total +
  calcOperationalQuarterlyPayout(state).total +
  calcNightQuarterlyPayout(state).total;

// ---------- Executive Dashboard ----------

export const calcQuarterlyFullDepartmentCost = (state: DashboardState): number =>
  calcTotalMonthlyDepartmentCost(state) * 3 + calcTotalQuarterlyMotivationCost(state);

export const calcNetValueCreated = (state: DashboardState): number =>
  calcTotalBusinessImpact(state.business) - calcQuarterlyFullDepartmentCost(state);

export const calcROI = (state: DashboardState): number => {
  const cost = calcQuarterlyFullDepartmentCost(state);
  if (cost === 0) return 0;
  return (calcNetValueCreated(state) / cost) * 100;
};

export const calcValueMultiplier = (state: DashboardState): number => {
  const cost = calcQuarterlyFullDepartmentCost(state);
  if (cost === 0) return 0;
  return calcTotalBusinessImpact(state.business) / cost;
};

export const calcAnnualizedDepartmentCost = (state: DashboardState): number =>
  calcQuarterlyFullDepartmentCost(state) * 4;

// ---------- Annual Compensation ----------

export interface AnnualCompensation {
  annualSalary: number;
  annualMonthlyBonuses: number;
  annualQuarterlyBonuses: number;
  totalAnnualCompensation: number;
}

const buildAnnualCompensation = (
  salary: number,
  monthlyTotal: number,
  quarterlyTotal: number
): AnnualCompensation => {
  const annualSalary = salary * 12;
  const annualMonthlyBonuses = (monthlyTotal - salary) * 12;
  const annualQuarterlyBonuses = quarterlyTotal * 4;
  return {
    annualSalary,
    annualMonthlyBonuses,
    annualQuarterlyBonuses,
    totalAnnualCompensation: annualSalary + annualMonthlyBonuses + annualQuarterlyBonuses,
  };
};

export const calcManagerAnnualCompensation = (state: DashboardState): AnnualCompensation =>
  buildAnnualCompensation(
    state.department.managerSalary,
    calcManagerMonthlyPayout(state).total,
    calcManagerQuarterlyPayout(state).total
  );

export const calcOperationalAnnualCompensation = (state: DashboardState): AnnualCompensation =>
  buildAnnualCompensation(
    state.department.operationalSalary,
    calcOperationalMonthlyPayout(state).total,
    calcOperationalQuarterlyPayout(state).total
  );

export const calcNightAnnualCompensation = (state: DashboardState): AnnualCompensation =>
  buildAnnualCompensation(
    state.department.nightSalary,
    calcNightMonthlyPayout(state).total,
    calcNightQuarterlyPayout(state).total
  );

export interface ExecutiveSnapshot {
  nrr: number;
  nps: number;
  slaPercent: number;
  totalBusinessImpact: number;
  quarterlyFullDepartmentCost: number;
  netValueCreated: number;
  roi: number;
  valueMultiplier: number;
}

export const buildExecutiveSnapshot = (state: DashboardState): ExecutiveSnapshot => ({
  nrr: calcNRR(state.business),
  nps: calcNPS(state.business),
  slaPercent: state.business.slaPercent,
  totalBusinessImpact: calcTotalBusinessImpact(state.business),
  quarterlyFullDepartmentCost: calcQuarterlyFullDepartmentCost(state),
  netValueCreated: calcNetValueCreated(state),
  roi: calcROI(state),
  valueMultiplier: calcValueMultiplier(state),
});

// ---------- Formatting ----------

export const formatKZT = (value: number): string => {
  const rounded = Math.round(value);
  return `${rounded.toLocaleString('ru-RU').replace(/ /g, ' ')} ₸`;
};

export const formatNumber = (value: number): string =>
  Math.round(value).toLocaleString('ru-RU').replace(/ /g, ' ');

export const formatPercent = (value: number, digits = 0): string =>
  `${value.toFixed(digits)}%`;
