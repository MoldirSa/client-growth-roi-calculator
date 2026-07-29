import type { DashboardState } from './types';

let idCounter = 0;
export const nextId = (): string => {
  idCounter += 1;
  return `row-${Date.now()}-${idCounter}`;
};

export const createInitialState = (): DashboardState => ({
  department: {
    managerSalary: 1200000,
    operationalSalary: 500000,
    nightSalary: 350000,
  },
  monthlyPools: {
    slaMonthlyFund: 300000,
  },
  quarterlyPools: {
    nrrQuarterlyFund: 900000,
    npsQuarterlyFund: 450000,
  },
  allocation: {
    nrr: { manager: 80, operational: 10, night: 10 },
    nps: { manager: 50, operational: 25, night: 25 },
    sla: { manager: 10, operational: 45, night: 45 },
  },
  sales: [
    { id: nextId(), name: 'Новый клиент', revenue: 8000000, commissionPercent: 6, comment: 'Привлечение нового клиента' },
    { id: nextId(), name: 'Продление', revenue: 12000000, commissionPercent: 2, comment: 'Продление существующего контракта' },
    { id: nextId(), name: 'Upsell', revenue: 4000000, commissionPercent: 5, comment: 'Расширение в рамках аккаунта' },
    { id: nextId(), name: 'Cross-sell', revenue: 2000000, commissionPercent: 5, comment: 'Новая продуктовая линия для существующего клиента' },
    { id: nextId(), name: 'Партнёрская продажа', revenue: 3000000, commissionPercent: 4, comment: 'Продажа через партнёрский канал' },
    { id: nextId(), name: 'Тендер', revenue: 5000000, commissionPercent: 3, comment: 'Выигран в открытом тендере' },
  ],
  products: [
    {
      id: nextId(),
      name: 'AML',
      status: 'Активен',
      monthlyImplementationBonus: 200000,
      quarterlyProductRevenue: 5000000,
      revenueSharePercent: 5,
      activeMonths: 3,
      comment: 'Модуль противодействия отмыванию денег',
    },
    {
      id: nextId(),
      name: 'Device Intelligence',
      status: 'Активен',
      monthlyImplementationBonus: 200000,
      quarterlyProductRevenue: 4000000,
      revenueSharePercent: 5,
      activeMonths: 3,
      comment: 'Модуль идентификации устройств',
    },
  ],
  business: {
    startingMRR: 50000000,
    endingMRR: 54000000,
    revenueChurn: 3000000,
    upsellRevenue: 4000000,
    crossSellRevenue: 2000000,
    recoveredRevenue: 1500000,
    productRevenueGenerated: 3000000,
    revenueProtected: 6000000,
    slaPercent: 97,
    promoters: 60,
    passives: 25,
    detractors: 15,
  },
});
