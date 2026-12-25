import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { UiStrings } from '../i18n/index.ts';
import { formatInr } from '../utils/format.ts';

export default function StressChart({ stress, strings }: { stress: StressTestReport; strings: UiStrings }) {
  const data = [
    { name: strings.scenarioBaseline, cashFlow: Math.round(stress.scenarios.baseline.quarterlyOperatingCashFlow), instalment: Math.round(stress.scenarios.baseline.quarterlyDebtService) },
    { name: strings.scenarioDrop30, cashFlow: Math.round(stress.scenarios.sales_drop_30.quarterlyOperatingCashFlow), instalment: Math.round(stress.scenarios.sales_drop_30.quarterlyDebtService) },
    { name: strings.scenarioLean, cashFlow: Math.round(stress.scenarios.lean_season_3m.quarterlyOperatingCashFlow), instalment: Math.round(stress.scenarios.lean_season_3m.quarterlyDebtService) },
  ];

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="2 2" stroke="#E4E1D9" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#57534E' }} axisLine={{ stroke: '#D6D3D1' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#57534E' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
          <Tooltip formatter={(val: unknown) => formatInr(Number(val))} contentStyle={{ borderRadius: 4, borderColor: '#D6D3D1', fontSize: 12 }} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="cashFlow" name="Operating cash" fill="#14532D" radius={[2, 2, 0, 0]} />
          <Bar dataKey="instalment" name="Loan instalment" fill="#B45309" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
