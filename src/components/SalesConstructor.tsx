import type { SaleTypeRow } from '../types';
import { calcSalePayout, calcTotalSalesIncentive, formatKZT } from '../calculations';
import { Card, SectionHeader, cellNumberInput, cellTextInput } from './ui';
import { EditableTable, type ColumnDef } from './EditableTable';
import { nextId } from '../sampleData';

interface SalesConstructorProps {
  rows: SaleTypeRow[];
  onChange: (rows: SaleTypeRow[]) => void;
}

export const SalesConstructor = ({ rows, onChange }: SalesConstructorProps) => {
  const updateRow = (id: string, patch: Partial<SaleTypeRow>) => {
    onChange(rows.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  };

  const addRow = () => {
    onChange([
      ...rows,
      { id: nextId(), name: 'Новый тип продажи', revenue: 0, commissionPercent: 0, comment: '' },
    ]);
  };

  const deleteRow = (id: string) => {
    onChange(rows.filter((row) => row.id !== id));
  };

  const columns: ColumnDef<SaleTypeRow>[] = [
    { key: 'name', label: 'Тип продажи', render: (r) => cellTextInput(r.name, (v) => updateRow(r.id, { name: v })) },
    {
      key: 'revenue',
      label: 'Выручка',
      align: 'right',
      render: (r) => cellNumberInput(r.revenue, (v) => updateRow(r.id, { revenue: v })),
    },
    {
      key: 'commission',
      label: 'Комиссия',
      align: 'right',
      width: '110px',
      render: (r) => cellNumberInput(r.commissionPercent, (v) => updateRow(r.id, { commissionPercent: v }), '%'),
    },
    {
      key: 'comment',
      label: 'Комментарий',
      render: (r) => cellTextInput(r.comment, (v) => updateRow(r.id, { comment: v })),
    },
    {
      key: 'payout',
      label: 'Выплата',
      align: 'right',
      render: (r) => <span className="font-medium text-slate-800">{formatKZT(calcSalePayout(r))}</span>,
    },
  ];

  return (
    <Card>
      <SectionHeader
        title="Конструктор мотивации по продажам (только для руководителя направления)"
        subtitle="выплата = выручка × комиссия % / 100"
      />
      <EditableTable
        columns={columns}
        rows={rows}
        onAdd={addRow}
        onDelete={deleteRow}
        addLabel="Добавить тип продажи"
        footer={
          <div className="text-sm text-slate-600">
            Итого по продажам:{' '}
            <span className="font-semibold text-slate-900">{formatKZT(calcTotalSalesIncentive(rows))}</span>
          </div>
        }
      />
    </Card>
  );
};
