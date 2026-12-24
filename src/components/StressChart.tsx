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
                    <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#44403c' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#44403c' }} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                    <Tooltip formatter={(val: unknown) => formatInr(Number(val))} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="cashFlow" name="Operating cash" fill="#059669" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="instalment" name="Loan instalment" fill="#d97706" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

