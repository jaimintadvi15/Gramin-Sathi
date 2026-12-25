import { useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { BusinessCategoryId, Language, LocalizedText } from '../data/types.ts';
import { pickText } from '../i18n/index.ts';
import { MicInputButton } from './VoiceButton.tsx';
import {
  AgricultureIcon,
  BusinessPlanningIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DairyBusinessIcon,
  EntrepreneurshipIcon,
  LocalMarketplaceIcon,
  PlusIcon,
  ScissorsIcon,
  SettingsIcon,
  type IconProps,
} from './icons/index.ts';

export interface CategorySliderOption {
  id: string;
  baseCategory: BusinessCategoryId;
  label: LocalizedText;
  shortDesc: LocalizedText;
  icon: ComponentType<IconProps>;
  isCustom?: boolean;
}

export const BUSINESS_CATEGORY_OPTIONS: CategorySliderOption[] = [
  {
    id: 'dairy',
    baseCategory: 'dairy',
    label: { en: 'Dairy', hi: 'डेयरी', gu: 'ડેરી' },
    shortDesc: {
      en: 'Milk collection, paneer, ghee & cattle feed',
      hi: 'दूध, पनीर, घी और पशु आहार',
      gu: 'દૂધ, પનીર, ઘી અને પશુ આહાર',
    },
    icon: DairyBusinessIcon,
  },
  {
    id: 'retail',
    baseCategory: 'retail',
    label: { en: 'Retail', hi: 'रिटेल', gu: 'રિટેલ' },
    shortDesc: {
      en: 'Kirana store, essentials & stationery',
      hi: 'किराना, जरूरी सामान व स्टेशनरी',
      gu: 'કરિયાણું, જરૂરી સામાન અને સ્ટેશનરી',
    },
    icon: LocalMarketplaceIcon,
  },
  {
    id: 'textiles',
    baseCategory: 'textiles',
    label: { en: 'Textiles', hi: 'वस्त्र', gu: 'વસ્ત્ર' },
    shortDesc: {
      en: 'Tailoring, boutique & alteration shop',
      hi: 'सिलाई, बुटीक व अल्टरेशन',
      gu: 'સિલાઈ, બુટીક અને ઓલ્ટરેશન',
    },
    icon: ScissorsIcon,
  },
  {
    id: 'agriculture',
    baseCategory: 'dairy',
    label: { en: 'Agriculture', hi: 'कृषि', gu: 'ખેતી' },
    shortDesc: {
      en: 'Seeds, fodder, nursery & farm inputs',
      hi: 'बीज, चारा, नर्सरी व कृषि सामग्री',
      gu: 'બિયારણ, ઘાસચારો, નર્સરી અને ખેતી સાધનો',
    },
    icon: AgricultureIcon,
  },
  {
    id: 'food_tea',
    baseCategory: 'retail',
    label: { en: 'Food & Tea', hi: 'खाद्य व चाय', gu: 'ખાણીપીણી' },
    shortDesc: {
      en: 'Tea stall, snacks, tiffin or bakery',
      hi: 'चाय, नाश्ता, टिफिन या बेकरी',
      gu: 'ચા, નાસ્તો, ટિફિન અથવા બેકરી',
    },
    icon: EntrepreneurshipIcon,
  },
  {
    id: 'handicrafts',
    baseCategory: 'textiles',
    label: { en: 'Handicrafts', hi: 'हस्तशिल्प', gu: 'હસ્તકલા' },
    shortDesc: {
      en: 'Embroidery, pottery & local artisan goods',
      hi: 'कढ़ाई, मिट्टी के बर्तन व स्थानीय कला',
      gu: 'ભરતકામ, માટીકામ અને સ્થાનિક કલા',
    },
    icon: BusinessPlanningIcon,
  },
  {
    id: 'services',
    baseCategory: 'retail',
    label: { en: 'Services', hi: 'सेवाएं', gu: 'સેવાઓ' },
    shortDesc: {
      en: 'Repair, salon, photocopy or solar support',
      hi: 'मरम्मत, सैलून, प्रिंट या सोलर सेवा',
      gu: 'રિપેર, સલૂન, પ્રિન્ટ અથવા સોલાર સેવા',
    },
    icon: SettingsIcon,
  },
  {
    id: 'custom',
    baseCategory: 'retail',
    label: { en: 'Custom', hi: 'अन्य (स्वयं)', gu: 'અન્ય (જાતે)' },
    shortDesc: {
      en: 'Enter any other business idea',
      hi: 'अपना कोई भी अन्य व्यवसाय लिखें',
      gu: 'તમારો કોઈ પણ અન્ય વ્યવસાય લખો',
    },
    icon: PlusIcon,
    isCustom: true,
  },
];

const CUSTOM_UI_TEXT: Record<
  Language,
  {
    inputLabel: string;
    placeholder: string;
    note: string;
    templateLabel: string;
    slideLeft: string;
    slideRight: string;
    speakBtn: string;
    voiceUnsupported: string;
  }
> = {
  en: {
    inputLabel: 'Your custom business category',
    placeholder: 'e.g. Poultry farm, Mobile repair, Flour mill',
    note: 'Uses closest starter cost model until you enter your own local prices inside Loan.',
    templateLabel: 'Closest cost model',
    slideLeft: 'Scroll categories left',
    slideRight: 'Scroll categories right',
    speakBtn: 'Speak',
    voiceUnsupported: 'Voice input unavailable',
  },
  hi: {
    inputLabel: 'अपनी व्यवसाय श्रेणी लिखें',
    placeholder: 'जैसे: पोल्ट्री फार्म, मोबाइल रिपेयर, आटा चक्की',
    note: 'जब तक आप लोन पेज में असली भाव नहीं डालते, निकटतम मॉडल उपयोग होगा।',
    templateLabel: 'निकटतम लागत मॉडल',
    slideLeft: 'बाएं स्क्रॉल करें',
    slideRight: 'दाएं स्क्रॉल करें',
    speakBtn: 'बोलें',
    voiceUnsupported: 'आवाज इनपुट उपलब्ध नहीं',
  },
  gu: {
    inputLabel: 'તમારો વ્યવસાય પ્રકાર લખો',
    placeholder: 'દા.ત.: પોલ્ટ્રી ફાર્મ, મોબાઈલ રિપેર, લોટની ઘંટી',
    note: 'જ્યાં સુધી તમે લોન પેજમાં સાચા ભાવ નાખો નહીં, ત્યાં સુધી નજીકનું મોડેલ વપરાશે.',
    templateLabel: 'નજીકનું ખર્ચ મોડેલ',
    slideLeft: 'ડાબે સ્ક્રોલ કરો',
    slideRight: 'જમણે સ્ક્રોલ કરો',
    speakBtn: 'બોલો',
    voiceUnsupported: 'વૉઇસ ઇનપુટ ઉપલબ્ધ નથી',
  },
};

export function CategorySlider({
  language,
  selectedCategory,
  selectedPreset,
  customBusinessName,
  showDescriptions = false,
  onSelect,
  onChangeCustomName,
  onChangeBaseCategory,
}: {
  language: Language;
  selectedCategory: BusinessCategoryId;
  selectedPreset?: string;
  customBusinessName?: string;
  showDescriptions?: boolean;
  onSelect: (patch: {
    category: BusinessCategoryId;
    categoryPreset: string;
    customBusinessName: string;
  }) => void;
  onChangeCustomName: (name: string) => void;
  onChangeBaseCategory?: (base: BusinessCategoryId) => void;
}) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const activePreset = selectedPreset || selectedCategory;
  const activeOption =
    BUSINESS_CATEGORY_OPTIONS.find((opt) => opt.id === activePreset) ??
    BUSINESS_CATEGORY_OPTIONS[0];
  const isCustom = activePreset === 'custom';
  const copy = CUSTOM_UI_TEXT[language];

  const syncScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener('resize', syncScrollState);
    return () => window.removeEventListener('resize', syncScrollState);
  }, []);

  const nudge = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 180, behavior: 'smooth' });
  };

  return (
    <div className="space-y-2.5">
      {/* Horizontal Category Slider Bar */}
      <div className="relative flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => nudge(-1)}
          disabled={!canScrollLeft}
          aria-label={copy.slideLeft}
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
            canScrollLeft
              ? 'border-[#D4D4CA] bg-white text-[#174C3C] hover:bg-[#F2F6F1]'
              : 'cursor-not-allowed border-[#E5E5DE] bg-[#FAF9F5] text-[#C2C6BF]'
          }`}
        >
          <ChevronLeftIcon size={15} inheritColor />
        </button>

        <div className="relative min-w-0 flex-1">
          {/* Subtle edge fades signaling scrollability */}
          {canScrollLeft && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-white to-transparent"
            />
          )}
          {canScrollRight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-5 bg-gradient-to-l from-white to-transparent"
            />
          )}

          <div
            ref={scrollRef}
            onScroll={syncScrollState}
            role="radiogroup"
            aria-label="Business category slider"
            className="no-scrollbar flex snap-x snap-mandatory gap-1.5 overflow-x-auto scroll-smooth py-0.5"
          >
            {BUSINESS_CATEGORY_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = activePreset === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={(e) => {
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      inline: 'nearest',
                      block: 'nearest',
                    });
                    onSelect({
                      category: opt.isCustom ? selectedCategory : opt.baseCategory,
                      categoryPreset: opt.id,
                      customBusinessName: opt.isCustom
                        ? (customBusinessName ?? '')
                        : opt.id === opt.baseCategory
                          ? ''
                          : opt.label.en,
                    });
                  }}
                  className={`inline-flex shrink-0 snap-start items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors min-h-[42px] ${
                    active
                      ? 'border-[#174C3C] bg-[#174C3C] text-white shadow-[0_1px_3px_rgba(23,76,60,0.18)]'
                      : opt.isCustom
                        ? 'border-dashed border-[#C5A46D] bg-[#FAF3E6]/60 text-[#26332D] hover:bg-[#FAF3E6]'
                        : 'border-[#D4D4CA] bg-white text-[#26332D] hover:border-[#8BAE9A] hover:bg-[#F2F6F1]'
                  }`}
                >
                  <Icon
                    size={15}
                    inheritColor={active}
                    color={active ? undefined : opt.isCustom ? '#8F5A12' : '#174C3C'}
                    animation="hover"
                  />
                  <span>{pickText(opt.label, language)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => nudge(1)}
          disabled={!canScrollRight}
          aria-label={copy.slideRight}
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
            canScrollRight
              ? 'border-[#D4D4CA] bg-white text-[#174C3C] hover:bg-[#F2F6F1]'
              : 'cursor-not-allowed border-[#E5E5DE] bg-[#FAF9F5] text-[#C2C6BF]'
          }`}
        >
          <ChevronRightIcon size={15} inheritColor />
        </button>
      </div>

      {/* Selected Preset Subtle Helper Text */}
      {!isCustom && (showDescriptions || activeOption.id !== activeOption.baseCategory) && (
        <p className="px-0.5 text-[11px] text-[#505B55]">
          {pickText(activeOption.shortDesc, language)}
        </p>
      )}

      {/* Expandable Custom Business Category Drawer */}
      <AnimatePresence initial={false}>
        {isCustom && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <div className="space-y-2.5 rounded-xl border border-[#DFC492] bg-[#FAF3E6]/65 p-3">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold text-[#26332D]" htmlFor="custom-business-cat">
                  {copy.inputLabel}
                </label>
                <MicInputButton
                  language={language}
                  labelSpeak={copy.speakBtn}
                  unsupportedMessage={copy.voiceUnsupported}
                  onTranscript={(txt) => onChangeCustomName(txt)}
                />
              </div>
              <input
                id="custom-business-cat"
                type="text"
                value={customBusinessName ?? ''}
                onChange={(e) => onChangeCustomName(e.target.value)}
                placeholder={copy.placeholder}
                className="gs-input text-sm"
              />
              {onChangeBaseCategory && (
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="font-medium text-[#505B55]">{copy.templateLabel}:</span>
                  {(['dairy', 'retail', 'textiles'] as BusinessCategoryId[]).map((base) => {
                    const activeBase = selectedCategory === base;
                    return (
                      <button
                        key={base}
                        type="button"
                        onClick={() => onChangeBaseCategory(base)}
                        className={`rounded-md border px-2 py-0.5 font-semibold capitalize transition-colors ${
                          activeBase
                            ? 'border-[#174C3C] bg-[#174C3C] text-white'
                            : 'border-[#D4D4CA] bg-white text-[#505B55] hover:bg-[#F2F6F1]'
                        }`}
                      >
                        {base}
                      </button>
                    );
                  })}
                </div>
              )}
              <p className="text-[11px] leading-snug text-[#8F5A12]">{copy.note}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
