import type {
    AdvisoryNarrative,
    CategoryTemplate,
    Language,
    LocalVerificationInput,
    VillageRecord,
} from '../data/types.ts';
import type { LoanCalculationResult } from '../domain/financialEngine.ts';
import type { StressTestReport } from '../domain/stressTest.ts';
import type { VerdictResult } from '../domain/verdictEngine.ts';
import { buildDeterministicNarrative, type AdvisoryPayload } from '../../server/advisoryPrompt.ts';

export async function fetchAdvisoryNarrative(params: {
    language: Language;
    village: VillageRecord | undefined;
    customVillageName: string;
    blockName: string;
    districtName: string;
    template: CategoryTemplate;
    skills: string;
    experience: string;
    loan: LoanCalculationResult;
    stress: StressTestReport;
    verdict: VerdictResult;
    competitorCount: number | null;
    verification: LocalVerificationInput;
    maxEligibleProjectCost: number;
}): Promise<AdvisoryNarrative> {
    const fallback = buildDeterministicNarrative(params);
    const payload: AdvisoryPayload = {
        language: params.language,
        villageName: params.village?.name ?? (params.customVillageName.trim() || 'Your village'),
        blockName: params.blockName,
        districtName: params.districtName,
        villagePopulation: params.village?.population.value ?? null,
        categoryName: params.template.name.en,
        skills: params.skills,
        experience: params.experience,
        verdict: params.verdict.verdict,
        loanSummary: {
            schemeName: params.loan.scheme?.name ?? 'Neither scheme applies',
            projectCost: params.loan.projectCost,
            loanAmount: params.loan.loanAmount,
            requiredUserContribution: params.loan.requiredUserContribution,
            quarterlyInstalment: params.loan.quarterlyInstalment,
            isLoanCapped: params.loan.isLoanCapped,
            extraContributionNeeded: params.loan.extraContributionNeeded,
            isRecommendedBelowMax: params.loan.projectCost < params.maxEligibleProjectCost - 5_000,
            maxEligibleProjectCost: params.maxEligibleProjectCost,
        },
        stressSummary: {
            baselineDscr: params.stress.scenarios.baseline.dscr,
            drop30CanService: params.stress.scenarios.sales_drop_30.canServiceDebt,
            leanSeasonCanService: params.stress.scenarios.lean_season_3m.canServiceDebt,
            recommendedReserve: params.stress.recommendedCashReserve,
        },
        competitorCount: params.competitorCount,
        verificationSummary: {
            hasRegularSupplier: params.verification.hasRegularSupplier,
            hasConfirmedBuyer: params.verification.hasConfirmedBuyer,
        },
    };

    try {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 7000);
        const res = await fetch('/api/advisory', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            signal: controller.signal,
        });
        window.clearTimeout(timer);
        if (!res.ok) return fallback;
        const data = (await res.json()) as AdvisoryNarrative;
        return data && typeof data.summaryHeadline === 'string' ? data : fallback;
    } catch {
        return fallback;
    }
}

