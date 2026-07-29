export interface DepartmentSettings {
  managerSalary: number;
  operationalSalary: number;
  nightSalary: number;
}

export interface MonthlyBonusPools {
  slaMonthlyFund: number;
}

export interface QuarterlyBonusPools {
  nrrQuarterlyFund: number;
  npsQuarterlyFund: number;
}

export interface AllocationSet {
  manager: number;
  operational: number;
  night: number;
}

export interface FundAllocation {
  nrr: AllocationSet;
  nps: AllocationSet;
  sla: AllocationSet;
}

export interface SaleTypeRow {
  id: string;
  name: string;
  revenue: number;
  commissionPercent: number;
  comment: string;
}

export interface ProductRow {
  id: string;
  name: string;
  status: string;
  monthlyImplementationBonus: number;
  quarterlyProductRevenue: number;
  revenueSharePercent: number;
  activeMonths: number;
  comment: string;
}

export interface BusinessResultsInputs {
  startingMRR: number;
  endingMRR: number;
  revenueChurn: number;
  upsellRevenue: number;
  crossSellRevenue: number;
  recoveredRevenue: number;
  productRevenueGenerated: number;
  revenueProtected: number;
  slaPercent: number;
  promoters: number;
  passives: number;
  detractors: number;
}

export interface DashboardState {
  department: DepartmentSettings;
  monthlyPools: MonthlyBonusPools;
  quarterlyPools: QuarterlyBonusPools;
  allocation: FundAllocation;
  sales: SaleTypeRow[];
  products: ProductRow[];
  business: BusinessResultsInputs;
}
