import type { ReactNode } from 'react';

export const Card = ({
  children,
  className = '',
  tone = 'light',
}: {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}) => {
  const toneClasses =
    tone === 'dark' ? 'bg-slate-900 border-slate-900' : 'bg-white border-slate-200';
  return <div className={`rounded-xl border shadow-sm p-5 ${toneClasses} ${className}`}>{children}</div>;
};

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-4">
    <h2 className="text-lg font-semibold text-slate-800 tracking-tight">{title}</h2>
    {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
  </div>
);

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  compact?: boolean;
}

export const NumberField = ({ label, value, onChange, suffix, compact }: NumberFieldProps) => (
  <label className="block">
    <span className="block text-xs font-medium text-slate-500 mb-1">{label}</span>
    <div className="relative">
      <input
        type="number"
        className={`w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:bg-white ${
          compact ? 'py-1.5' : ''
        } ${suffix ? 'pr-9' : ''}`}
        value={Number.isNaN(value) ? '' : value}
        onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
      />
      {suffix && (
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">{suffix}</span>
      )}
    </div>
  </label>
);

export const PercentField = (props: Omit<NumberFieldProps, 'suffix'>) => (
  <NumberField {...props} suffix="%" />
);

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export const TextField = ({ label, value, onChange }: TextFieldProps) => (
  <label className="block">
    <span className="block text-xs font-medium text-slate-500 mb-1">{label}</span>
    <input
      type="text"
      className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:bg-white"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </label>
);

export const cellNumberInput = (
  value: number,
  onChange: (value: number) => void,
  suffix?: string
) => (
  <div className="relative">
    <input
      type="number"
      className={`w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 ${
        suffix ? 'pr-7' : ''
      }`}
      value={Number.isNaN(value) ? '' : value}
      onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
    />
    {suffix && <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400">{suffix}</span>}
  </div>
);

export const cellTextInput = (value: string, onChange: (value: string) => void) => (
  <input
    type="text"
    className="w-full rounded border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);
