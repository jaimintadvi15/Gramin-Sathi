import type { Language } from '../src/data/types.ts';

export type ToolKind = 'ideas' | 'feasibility' | 'risk';

export interface ToolAdvisoryRequest {
  tool: ToolKind;
  language: Language;
  context: Record<string, unknown>;
}

export interface ToolAdvisoryResponse {
  source: 'gemini' | 'deterministic_fallback';
  headline: string;
  explanation: string;
  tips: string[];
}

export function buildToolsPrompt(req: ToolAdvisoryRequest): string {
  const langName = req.language === 'gu' ? 'Gujarati' : req.language === 'hi' ? 'Hindi' : 'English';
  return `You are GraminSaathi, a plain-language advisor for first-time rural entrepreneurs.
Return ONLY valid JSON:
{
  "headline": string,
  "explanation": string,
  "tips": string[]
}
RULES:
1. Write strictly in simple ${langName} suitable for audio read-aloud.
2. NEVER calculate, change, or invent any ₹ money amounts, scores, or local statistics.
3. Only explain the pre-computed JSON values below. If a field is null/missing, say to verify it locally.

TOOL: ${req.tool}
VERIFIED DATA:
${JSON.stringify(req.context, null, 2)}
`;
}

export function buildToolsFallback(req: ToolAdvisoryRequest): ToolAdvisoryResponse {
  const { tool, language } = req;
  if (language === 'gu') {
    if (tool === 'ideas') {
      return {
        source: 'deterministic_fallback',
        headline: 'તમારા બજેટ અને કૌશલ્ય મુજબ શ્રેષ્ઠ વિકલ્પો',
        explanation: 'નીચેના વિચારો તમારી ઉપલબ્ધ મૂડી, ગામના સંસાધનો અને અનુભવના આધારે ક્રમમાં ગોઠવાયેલા છે.',
        tips: [
          'પહેલા સૌથી વધુ મેળ ખાતા 1–2 વિચારોની શક્યતા તપાસો.',
          'જે કામમાં સ્થાનિક સંસાધન તૈયાર હોય તેનાથી ખર્ચ ઓછો થાય છે.',
        ],
      };
    }
    if (tool === 'feasibility') {
      return {
        source: 'deterministic_fallback',
        headline: 'શક્યતા તપાસનો સારાંશ',
        explanation: 'આ સ્કોર માંગ, સ્પર્ધા, ખર્ચ/હપ્તા અને મૂડી મેળના આધારે કોડ દ્વારા ગણાયો છે.',
        tips: [
          'જો કોઈ ડેટા ઉપલબ્ધ ન હોય તો અરજી પહેલા ગામમાં તેની જાતે પુષ્ટિ કરો.',
          'ખર્ચ વધારે હોય તો નાના પાયે શરૂઆત કરો.',
        ],
      };
    }
    return {
      source: 'deterministic_fallback',
      headline: 'નાણાકીય અને કામગીરીના જોખમોનો સારાંશ',
      explanation: 'રોકાણ કરતા પહેલા લાલ (ઉચ્ચ) અને પીળા (મધ્યમ) જોખમો પર ખાસ ધ્યાન આપો.',
      tips: [
        'ઓછામાં ઓછા 2 સપ્લાયર અને 2 વેચાણ માધ્યમ રાખો.',
        'મંદીના 3 મહિના માટે રોકડ અનામત અલગ રાખો.',
      ],
    };
  }

  if (language === 'hi') {
    if (tool === 'ideas') {
      return {
        source: 'deterministic_fallback',
        headline: 'आपकी पूंजी और कौशल के अनुसार उपयुक्त विकल्प',
        explanation: 'ये सुझाव आपकी उपलब्ध राशि, गांव के संसाधनों और अनुभव के आधार पर क्रमबद्ध हैं।',
        tips: [
          'सबसे ऊपर वाले 1–2 विकल्पों की पहले व्यवहार्यता जांच करें।',
          'उपलब्ध संसाधनों के उपयोग से शुरुआती खर्च कम रहता है।',
        ],
      };
    }
    if (tool === 'feasibility') {
      return {
        source: 'deterministic_fallback',
        headline: 'व्यवहार्यता जांच का सारांश',
        explanation: 'यह स्कोर मांग, प्रतिस्पर्धा, खर्च/किश्त और पूंजी मेल से कोड द्वारा निकाला गया है।',
        tips: [
          'अधूरे स्थानीय डेटा की पुष्टि गांव में जाकर स्वयं करें।',
          'बड़े जोखिम दिखें तो छोटा स्तर चुनें।',
        ],
      };
    }
    return {
      source: 'deterministic_fallback',
      headline: 'वित्तीय व संचालन जोखिम सारांश',
      explanation: 'निवेश से पहले उच्च और मध्यम जोखिम वाले बिंदुओं को कम करने की योजना बनाएं।',
      tips: [
        'कम से कम 2 सप्लायर और 2 बिक्री माध्यम रखें।',
        '3 महीने की मंदी के लिए आपातकालीन बचत रखें।',
      ],
    };
  }

  if (tool === 'ideas') {
    return {
      source: 'deterministic_fallback',
      headline: 'Best-fit rural business ideas for your resources',
      explanation: 'Ideas are ranked deterministically using your available margin, stated skills, experience, and village resources.',
      tips: [
        'Test the top 1–2 ideas inside the Feasibility Checker before buying equipment.',
        'Starting with assets you already own reduces loan pressure.',
      ],
    };
  }
  if (tool === 'feasibility') {
    return {
      source: 'deterministic_fallback',
      headline: 'Practical feasibility summary',
      explanation: 'This score combines demand, competition, operating expenses vs. loan repayment, and capital fit — all calculated in code.',
      tips: [
        'Verify any flagged missing local data in your village before applying.',
        'If expenses look tight, compare a smaller starter scale first.',
      ],
    };
  }
  return {
    source: 'deterministic_fallback',
    headline: 'Pre-investment risk summary',
    explanation: 'Review high and medium risks across loan burden, seasonality, buyers, suppliers, and competition before committing money.',
    tips: [
      'Avoid relying on a single buyer or single wholesale supplier.',
      'Hold a cash buffer for slow months before taking full debt.',
    ],
  };
}
