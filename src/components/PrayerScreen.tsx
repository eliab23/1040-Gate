'use client';

import NationMapCard from '@/components/NationMapCard';
import { getNationById } from '@/data/nations';
import { useEffect, useRef, useState } from 'react';
import {
  CUSTOM_PRAYER_LABELS,
  LANGUAGE_OPTIONS,
  PRAYER_PRESETS,
} from '@/data/prayers';
import { GateSettings } from '@/types/prayerGate';


interface PrayerScreenProps {
  onSelectNation?: (nationId: string) => void;
  settings: GateSettings;
  onUnlock: (method:'voice' | 'manual') => void;
  onBypass: () => void;
  
}

// Minimal browser Web Speech API types
interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[.,!?;:'"()\-–—፡።፣፤]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

const MAX_WRONG_WORDS = 8;
function analyzeTranscript(transcript: string, prayer: string){
  const prayerWords = normalizeWords(prayer);
  const prayerWordSet = new Set(prayerWords);
  const spokenList = normalizeWords(transcript);
  const spokenSet = new Set(spokenList);

  

  const matchedCount = prayerWords.filter((word) =>
    spokenSet.has(word)
  ).length;

  const requiredMatches = Math.min(10, Math.ceil(prayerWords.length * 0.5));
  const wrongCount = spokenList.filter((word) => !prayerWordSet.has(word)).length;

  return {
    matchedCount,
    requiredMatches,
    isMatch: prayerWords.length > 0 && matchedCount >= requiredMatches,
    wrongCount,
  };
}

export default function PrayerScreen({
  settings,
  onUnlock,
  onBypass,
  onSelectNation,
}: PrayerScreenProps) {
  const [listening, setListening] = useState(false);
  const [heardText, setHeardText] = useState('');
  const [voiceMessage, setVoiceMessage] = useState('');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const [wrongCount, setWrongCount] =  useState(0);
  const [voiceVerified, setVoiceVerified] = useState(false);
  const activeNation = getNationById(settings.selectedNationId);

  // Pick the active prayer title and text based on settings
  const selectedPreset = PRAYER_PRESETS.find(
    (preset) => preset.id === settings.selectedPresetId
  );
  const customText = settings.customPrayer[settings.language].trim();
  const isCustom = settings.selectedPresetId === 'custom';

  const prayerTitle = isCustom
    ? CUSTOM_PRAYER_LABELS[settings.language].title
    : (selectedPreset ?? PRAYER_PRESETS[0]).title[settings.language];

  const prayerText =
    isCustom && customText.length > 0
      ? customText
      : (selectedPreset ?? PRAYER_PRESETS[0]).text[settings.language];

  const speechLang =
    LANGUAGE_OPTIONS.find((l) => l.code === settings.language)?.speechLang ??
    'en-US';

  // Stop microphone cleanly if the user leaves this screen
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function stopListening() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  }

  function startListening() {
    setVoiceMessage('');
    setHeardText('');
    setWrongCount(0);
    setVoiceVerified(false);

    const speechWindow = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };

    const SpeechRecognition =
      speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceMessage(
        'Voice recognition is not supported in this browser. Use "I Have Prayed" below.'
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = speechLang;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let combined = '';
      for (let i = 0; i < event.results.length; i++) {
        combined += event.results[i][0].transcript + ' ';
      }
      const trimmed = combined.trim();
      setHeardText(trimmed);
    const analysis = analyzeTranscript(trimmed, prayerText);
    setWrongCount(analysis.wrongCount);

      if (analysis.isMatch) {
        stopListening();
        setVoiceVerified(true);
        setVoiceMessage(
          '✓ Prayer recognized! Click "I Finished Praying - Unlock" when you are ready.'
        );
        return;
      }
      if (analysis.wrongCount >= MAX_WRONG_WORDS){
        stopListening();
        setVoiceMessage(
            `Wrong word limit reached (${MAX_WRONG_WORDS}/${MAX_WRONG_WORDS}). Please read the prayer above and try again.`
        );
      }
    };

    recognition.onerror = (event) => {
      setListening(false);
      if (event.error === 'not-allowed') {
        setVoiceMessage(
          'Microphone permission was denied. Use "I Have Prayed" below.'
        );
      } else if (event.error === 'language-not-supported') {
        setVoiceMessage(
          `Your browser does not support voice recognition for ${speechLang}. Use "I Have Prayed" below.`
        );
      } else {
        setVoiceMessage(
          `Voice listening stopped (${event.error}). Try again or use "I Have Prayed".`
        );
      }
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }

  return (
    <div className="space-y-6 py-2">
      {/* Mode & Prayer Title */}
      <div className="text-center space-y-1">
        <span className="inline-block rounded-full border border-[#F59E0B]/40 px-3 py-1 text-xs font-medium text-[#F59E0B]">
          {settings.mode === 'shared' ? 'Shared Blessing' : 'Personal Focus'}
        </span>
        <h2 className="pt-2 text-lg font-semibold text-[#F8FAFC]">
          {prayerTitle}
        </h2>
      </div>
      <NationMapCard
        nation={activeNation}
        onSelectNation={onSelectNation}
      />
      {/* Prayer Card */}
      <div className='rounded-2xl border border-[#F8FAFC]/15  bg-[#F8FAFC]/5 p-5'>
        <p className="text-base leading-relaxed text-[#F8FAFC]">
          {prayerText}
        </p>
      </div>
       
    {/* Finish Button (Works for both Silent/public &after voice*/}
    <button
      type='button'
      onClick={() => {
        stopListening();
        onUnlock(voiceVerified ? 'voice':'manual');
      }}
      className='w-full rounded-2xl bg-[#F59E0B] py-3.5 text-sm font-semibold text-[#0F172A] transition-opacity hover:opacity-90'>
      I Finished Praying - Unlock
    </button>

    {/* Optional Voice Unlock Section */}
    <div className='space-y-3'>
        <button
           type='button'
           onClick={listening ? stopListening: startListening}
           className={`w-full rounded-2xl border py-3.5 rext-sm font-semibold
           transition-colors ${
            listening
              ? 'border-[#F59E0B] bg-[#F59E0B]/20 text-[#F59E0B]'
              : 'border-[#F59E0B] bg-[#F59E0B] text-[#0F172A] hover:opacity-90'
           }`}>
            {listening
                ? '● Listening... (Tap to Stop)'
                : 'Speak Prayer to Unlock'}
        </button>
        {heardText && (
            <p className='rounded-xl border border-[#F8FAFC]/10 p-3 text-xs text-[#F8FAFC]/70"'>
                Heard: <span className='text-[#F8FAFC]'>
                    {heardText}</span>
            </p>
        )}
        {listening && wrongCount > 0 &&(
          <p>
            Wrong words:{wrongCount} / {MAX_WRONG_WORDS} - speak the prayer shown above
          </p>
        )}

        {voiceMessage && (
            <p className='text-center text-xs text-[#F59E0B]'>{voiceMessage}</p>
        )}
    </div>

    {/* Manual Falback & Urgent Bypass */}
    <div className='space-y-2 pt-2 border-t border-[#F8FAFC]/10'>
        
        <button
            type='button'
            onClick={() => {
                stopListening();
                onBypass();
            }}
            className='w-full py-2 text-xs text-[#F8FAFC]/55 underline-offset-4  hover:text-[#F59E0B] hover:underline'>
            Urgent Bypass (Exit Now)
        </button>
    </div>
    </div>
    );
}
