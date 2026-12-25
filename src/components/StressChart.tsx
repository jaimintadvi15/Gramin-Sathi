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
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E5DE" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#505B55' }} axisLine={{ stroke: '#D4D4CA' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#777F79' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
          <Tooltip
            formatter={(val: unknown) => formatInr(Number(val))}
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderRadius: 8,
              borderColor: '#E5E5DE',
              color: '#26332D',
              boxShadow: '0 4px 12px rgba(38,51,45,0.08)',
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11, color: '#505B55' }} />
          <Bar dataKey="cashFlow" name="Operating cash" fill="#174C3C" radius={[3, 3, 0, 0]} />
          <Bar dataKey="instalment" name="Loan instalment" fill="#C5A46D" radius={[3, 3, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
