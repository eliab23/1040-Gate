'use client'
import SettingsScreen from "@/components/SettingsScreen";
import { DEFAULT_SETTINGS } from "@/data/prayers";
import { GateSettings, ScreenState } from "@/types/prayerGate";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [settings, setSettings] = useState<GateSettings>(DEFAULT_SETTINGS);
  const [screen, setScreen] = useState<ScreenState>('settings');  return (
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
        <div className="py-12 text-center">
          <p className="text-sm text-[#f8fafc]/70">
            Our calm lock-screen frame is ready. Next, we will build the Settings screen here.
          </p>
        </div>
      </div>
    </main>
    
  );
}
