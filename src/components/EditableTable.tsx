import type { ReactNode } from 'react';

export interface ColumnDef<T> {
  key: string;
  label: string;
  align?: 'left' | 'right';
  width?: string;
  render: (row: T) => ReactNode;
}

interface EditableTableProps<T extends { id: string }> {
  columns: ColumnDef<T>[];
  rows: T[];
  onDelete: (id: string) => void;
  onAdd: () => void;
  addLabel: string;
  footer?: ReactNode;
}

export function EditableTable<T extends { id: string }>({
  columns,
  rows,
  onDelete,
  onAdd,
  addLabel,
  footer,
}: EditableTableProps<T>) {
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400 border-b border-slate-200">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`pb-2 pr-3 ${col.align === 'right' ? 'text-right' : 'text-left'}`}
                  style={col.width ? { width: col.width } : undefined}
                >
                  {col.label}
                </th>
              ))}
              <th className="pb-2 w-10" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-slate-100 last:border-b-0">
                {columns.map((col) => (
                  <td key={col.key} className={`py-1.5 pr-3 align-middle ${col.align === 'right' ? 'text-right' : ''}`}>
                    {col.render(row)}
                  </td>
                ))}
                <td className="py-1.5 text-center">
                  <button
                    onClick={() => onDelete(row.id)}
                    className="text-slate-400 hover:text-rose-600 transition-colors px-2"
                    title="Delete row"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button
          onClick={onAdd}
          className="text-sm font-medium text-blue-700 hover:text-blue-900 border border-blue-200 hover:border-blue-300 bg-blue-50 hover:bg-blue-100 rounded-md px-3 py-1.5 transition-colors"
        >
          + {addLabel}
        </button>
        {footer}
      </div>
    </div>
  );
}
