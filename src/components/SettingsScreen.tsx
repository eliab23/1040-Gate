'use client';

import { GateSettings } from "@/types/prayerGate";


interface SettingsScreenProps {
    settings: GateSettings;
    onChange: (Updated: GateSettings) => void;
    onOpenKeypad: () => void;
}

export default function SettingsScreen({
    settings,
    onChange,
    onOpenKeypad,
}: SettingsScreenProps) {
    const isCustomSelected = settings.selectedPresetId === 'custom';

    return (
        <div className="space-y-6">
            {/* 1. Opt-in Enable/Disabe Toggle */}
            <div className="flex items-center justify-between rounded-2xl border border-[#f8fafc] p-4">
                <p className="font-medium text-[#f8fafc]">Enable 1040 Prayer Gate</p>
                <p className="text-xs text-[#f8fafc]/60">
                    {settings.enabled
                        ? 'Active: entering 1040 opens the prayer gate'
                        : 'OFF by default: entering 1040 unlocks directly'}
                </p>
            </div>
        <button
            type="button"
            onClick={() => onChange({ ...settings, enabled: !settings.enabled })}
            aria-pressed={settings.enabled}
            className={`w-14 h-8 rounded-full p-1 transition-colors ${settings.enabled ? 'bg-[#f59e0b]' : 'bg-[#f8fafc]/20'}`}>
                <span className={`block h-6 w-6 rounded-full bg-[#0f172A] transition-transform${settings.enabled ? 'translate-x-6' : 'translate-x-0'}`}/>
        </button>
        </div>
        
    )
}
