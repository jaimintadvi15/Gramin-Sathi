import { useEffect, useRef, useState } from 'react';
import { MicOffIcon, VoiceInteractionIcon, VolumeOffIcon, VolumeOnIcon } from './icons/index.ts';
import type { Language } from '../data/types.ts';
import {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  startVoiceInput,
  stopSpeaking,
} from '../services/voiceService.ts';

export function ReadAloudButton({
  text,
  language,
  labelListen,
  labelStop,
  className = '',
}: {
  text: string;
  language: Language;
  labelListen: string;
  labelStop: string;
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => stopSpeaking(), []);

  if (!isSpeechSynthesisSupported()) return null;

  const toggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    if (!speakText(text, language, () => setSpeaking(false))) setSpeaking(false);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`no-print inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-50 ${className}`}
    >
      {speaking ? (
        <VolumeOffIcon size={16} color="#174C3C" animation="hover" />
      ) : (
        <VolumeOnIcon size={16} color="#174C3C" animation="hover" />
      )}
      <span>{speaking ? labelStop : labelListen}</span>
    </button>
  );
}

export function MicInputButton({
  language,
  labelSpeak,
  unsupportedMessage,
  onTranscript,
}: {
  language: Language;
  labelSpeak: string;
  unsupportedMessage: string;
  onTranscript: (text: string) => void;
}) {
  const [listening, setListening] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => () => {
    stopRef.current?.();
  }, []);

  const handleClick = () => {
    setErrorMsg(null);
    if (listening) {
      stopRef.current?.();
      setListening(false);
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      setErrorMsg(unsupportedMessage);
      return;
    }
    setListening(true);
    stopRef.current = startVoiceInput({
      language,
      onResult: (t) => {
        onTranscript(t);
        setListening(false);
      },
      onError: () => {
        setErrorMsg(unsupportedMessage);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
  };

  return (
    <div className="inline-flex flex-col items-end">
      <button
        type="button"
        onClick={handleClick}
        className={`no-print inline-flex min-h-[32px] items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
          listening
            ? 'border-red-300 bg-red-50 text-red-800'
            : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
        }`}
      >
        {listening ? (
          <MicOffIcon size={15} inheritColor />
        ) : (
          <VoiceInteractionIcon size={15} animation="contextual" />
        )}
        <span>{listening ? 'Listening…' : labelSpeak}</span>
      </button>
      {errorMsg && <span className="mt-1 text-[11px] text-[#9A3412]">{errorMsg}</span>}
    </div>
  );
}
