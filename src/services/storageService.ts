import type { LocalVerificationInput, MoratoriumInterestMode, RealNumbersInput, UserInputs } from '../data/types.ts';

const STORAGE_KEY = 'graminsathi_pilot_state_v1';

export interface PersistedAppState {
    inputs: UserInputs;
    verification: LocalVerificationInput;
    moratoriumMode: MoratoriumInterestMode;
    checkedDocIds: string[];
    applicantName: string;
    useRecommendedSize: boolean;
    customLeanSeasonPct: number | null;
    realNumbers?: RealNumbersInput;
    savedAt: string;
}

export function saveAppState(state: Omit<PersistedAppState, 'savedAt'>): void {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, savedAt: new Date().toISOString() }));
    } catch { /* noop */ }
}

export function loadAppState(): PersistedAppState | null {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as PersistedAppState;
        return parsed && parsed.inputs ? parsed : null;
    } catch {
        return null;
    }
}

