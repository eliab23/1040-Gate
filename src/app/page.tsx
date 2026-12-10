'use client'
import SettingsScreen from "@/components/SettingsScreen";
import { DEFAULT_SETTINGS } from "@/data/prayers";
import { GateSettings, ScreenState, UnlockReason } from "@/types/prayerGate";
import { useEffect, useState } from "react";
import KeypadScreen from "@/components/KeypadScreen";
import PrayerScreen from "@/components/PrayerScreen";
import UnlockedScreen from "@/components/UnlockedScreen";

const STORAGE_KEY = 'prayer-gate-settings-v1';

export default function Home() {
  const [settings, setSettings] = useState<GateSettings>(DEFAULT_SETTINGS);
  const [hasLoadedSettings, setHasLoadedSettings] = useState(false);
  const [screen, setScreen] = useState<ScreenState>('settings');
  const [unlockReason, setUnlockReason] = useState<UnlockReason>('direct');

  //Laad saved settings once in the browser
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if(raw){
        const parsed = JSON.parse(raw) as Partial<GateSettings>;
        setSettings({
          ...DEFAULT_SETTINGS,
          ...parsed,
          customPrayer:{
            ...DEFAULT_SETTINGS.customPrayer,
            ...(parsed.customPrayer ?? {}),
          },
        });
      }
    }catch {
  // keep defaults if localStorage is unavailable or invalid
    } finally {
      setHasLoadedSettings(true);
    }
  }, []);

  // Save settings whenevery they change (after initail load)
  useEffect(() => {
    if(!hasLoadedSettings) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
        // Ignore storage errors in private browsing
    }
  }, [settings, hasLoadedSettings]);
  
  function handleKeypadSuccess() {
    if(settings.enabled) {
      setScreen('prayer');
    } else {
      setScreen('unlocked');
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-[#0f172a] text-[#f8fafc]">
      <div className="w-full max-w-md rounded-3xl border border-[#f8fafc]/15 bg-[#0f172a] p-6 shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#f8fafc]/10 pb-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#f59e0b]">
              10/40 Window Prototype
            </p>
            <h1 className="text-xl font-semibold text-[#f8fafc]">
              1040 Prayer Gate
            </h1>
          </div>
          <span className="rounded-full border border-[#f59e0B]/40 px-3 py-1 text-xs font-medium text-[#f59e0b]">
           {settings.enabled ? 'Gate ON' : 'Gate Off'}
          </span>
        </header>
        {screen === 'settings' && (
          <SettingsScreen 
            settings={settings}
            onChange={setSettings}
            onOpenKeypad={() => setScreen('keypad')}/>
        )}
        {screen ==='keypad' && (
          <KeypadScreen 
            gateEnabled={settings.enabled}
            onSuccess={handleKeypadSuccess}
            onOpenSettings={() => setScreen('settings')}/>
        )}
       
       {screen === 'prayer' && (
        <PrayerScreen 
            settings={settings}
            onUnlock={(method) => {
              setUnlockReason(method);
              setScreen('unlocked');}}
            onBypass={() => {
              setUnlockReason('bypass');
              setScreen('unlocked');}}
            onSelectNation={(nationId) =>
              setSettings((prev) => ({...prev, selectedNationId: nationId}))
            }
            />
       )}

       {screen === 'unlocked' && (
          <UnlockedScreen 
           settings={settings}
           unlockReason={unlockReason}
           onLockAgain={() => setScreen('keypad')}
           onOpenSettings={() => setScreen('settings')}
           />
        )}
      </div>
    </main>
    
  );
}
