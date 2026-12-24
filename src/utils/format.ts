export function formatInr(value: number | null | undefined, maximumFractionDigits = 0): string {
    if (value === null || value === undefined || !Number.isFinite(value)) return '—';
    return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: maximumFractionDigits, maximumFractionDigits })}`;
}

export function formatInrExact(value: number | null | undefined): string {
    if (value === null || value === undefined || !Number.isFinite(value)) return '—';
    return `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function downloadCsv(filename: string, rows: Array<Array<string | number>>): void {
    const esc = (c: string | number) => {
        const s = String(c);
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const blob = new Blob([rows.map((r) => r.map(esc).join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

