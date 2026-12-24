import type { Language } from '../data/types.ts';

function getSpeechLocale(language: Language): string {
    return language === 'gu' ? 'gu-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
}

export function isSpeechRecognitionSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(
        (window as unknown as Record<string, unknown>).SpeechRecognition ||
        (window as unknown as Record<string, unknown>).webkitSpeechRecognition,
    );
}

export function isSpeechSynthesisSupported(): boolean {
    if (typeof window === 'undefined') return false;
    return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

interface SpeechRecognitionLike {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
    onerror: ((event: { error: string }) => void) | null;
    onend: (() => void) | null;
    start: () => void;
    stop: () => void;
}

export function startVoiceInput(options: {
    language: Language;
    onResult: (text: string) => void;
    onError?: (reason: string) => void;
    onEnd?: () => void;
}): (() => void) | null {
    if (!isSpeechRecognitionSupported()) {
        options.onError?.('unsupported');
        return null;
    }
    const win = window as unknown as Record<string, new () => SpeechRecognitionLike>;
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    const recognition = new Ctor();
    recognition.lang = getSpeechLocale(options.language);
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event) => {
        const t = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
        if (t) options.onResult(t);
    };
    recognition.onerror = (event) => options.onError?.(event.error || 'error');
    recognition.onend = () => options.onEnd?.();
    try {
        recognition.start();
        return () => {
            try { recognition.stop(); } catch { /* noop */ }
        };
    } catch {
        options.onError?.('start_failed');
        return null;
    }
}

export function speakText(text: string, language: Language, onEnd?: () => void): boolean {
    if (!isSpeechSynthesisSupported() || !text.trim()) return false;
    try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const locale = getSpeechLocale(language);
        u.lang = locale;
        u.rate = 0.94;
        const voices = window.speechSynthesis.getVoices();
        const match =
            voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ||
            voices.find((v) => v.lang.toLowerCase().startsWith(language));
        if (match) u.voice = match;
        u.onend = () => onEnd?.();
        u.onerror = () => onEnd?.();
        window.speechSynthesis.speak(u);
        return true;
    } catch {
        return false;
    }
}

export function stopSpeaking(): void {
    if (!isSpeechSynthesisSupported()) return;
    try { window.speechSynthesis.cancel(); } catch { /* noop */ }
}

