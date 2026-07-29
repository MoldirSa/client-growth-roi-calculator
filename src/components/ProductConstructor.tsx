import type { ProductRow } from '../types';
import {
  calcProductMonthlyPayout,
  calcProductQuarterlyPayout,
  calcTotalMonthlyProductBonus,
  calcTotalQuarterlyProductShare,
  formatKZT,
} from '../calculations';
import { Card, SectionHeader, cellNumberInput, cellTextInput } from './ui';
import { EditableTable, type ColumnDef } from './EditableTable';
import { nextId } from '../sampleData';

interface ProductConstructorProps {
  rows: ProductRow[];
  onChange: (rows: ProductRow[]) => void;
}

export const ProductConstructor = ({ rows, onChange }: ProductConstructorProps) => {
  const updateRow = (id: string, patch: Partial<ProductRow>) => {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const addRow = () => {
    onChange([
      ...rows,
      {
        id: nextId(),
        name: 'Новый продукт',
        status: 'Пилот',
        monthlyImplementationBonus: 200000,
        quarterlyProductRevenue: 0,
        revenueSharePercent: 5,
        activeMonths: 3,
        comment: '',
      },
    ]);
  };

  const deleteRow = (id: string) => {
    onChange(rows.filter((row) => row.id !== id));
  };

  const columns: ColumnDef<ProductRow>[] = [
    { key: 'name', label: 'Продукт', render: (r) => cellTextInput(r.name, (v) => updateRow(r.id, { name: v })) },
    { key: 'status', label: 'Статус', render: (r) => cellTextInput(r.status, (v) => updateRow(r.id, { status: v })) },
    {
      key: 'monthlyBonus',
      label: 'Ежемес. бонус за внедрение',
      align: 'right',
      render: (r) => cellNumberInput(r.monthlyImplementationBonus, (v) => updateRow(r.id, { monthlyImplementationBonus: v })),
    },
    {
      key: 'quarterlyRevenue',
      label: 'Квартальная выручка',
      align: 'right',
      render: (r) => cellNumberInput(r.quarterlyProductRevenue, (v) => updateRow(r.id, { quarterlyProductRevenue: v })),
    },
    {
      key: 'share',
      label: 'Доля от выручки',
      align: 'right',
      width: '100px',
      render: (r) => cellNumberInput(r.revenueSharePercent, (v) => updateRow(r.id, { revenueSharePercent: v }), '%'),
    },
    {
      key: 'activeMonths',
      label: 'Активных мес.',
      align: 'right',
      width: '90px',
      render: (r) => cellNumberInput(r.activeMonths, (v) => updateRow(r.id, { activeMonths: v })),
    },
    {
      key: 'comment',
      label: 'Комментарий',
      render: (r) => cellTextInput(r.comment, (v) => updateRow(r.id, { comment: v })),
    },
    {
      key: 'monthlyPayout',
      label: 'Ежемес. выплата',
      align: 'right',
      render: (r) => <span className="font-medium text-slate-800">{formatKZT(calcProductMonthlyPayout(r))}</span>,
    },
    {
      key: 'quarterlyPayout',
      label: 'Квартальная выплата',
      align: 'right',
      render: (r) => <span className="font-medium text-slate-800">{formatKZT(calcProductQuarterlyPayout(r))}</span>,
    },
  ];

  return (
    <Card>
      <SectionHeader
        title="Конструктор мотивации по продуктам"
        subtitle="ежемесячно = бонус за внедрение · квартально = выручка × доля % / 100"
      />
      <EditableTable
        columns={columns}
        rows={rows}
        onAdd={addRow}
        onDelete={deleteRow}
        addLabel="Добавить продукт"
        footer={
          <div className="flex gap-6 text-sm text-slate-600">
            <div>
              Итого ежемесячный бонус: <span className="font-semibold text-slate-900">{formatKZT(calcTotalMonthlyProductBonus(rows))}</span>
            </div>
            <div>
              Итого квартальная доля: <span className="font-semibold text-slate-900">{formatKZT(calcTotalQuarterlyProductShare(rows))}</span>
            </div>
          </div>
        }
      />
    </Card>
  );
};
