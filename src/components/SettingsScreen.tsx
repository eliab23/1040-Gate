'use client';

import { CUSTOM_PRAYER_LABELS, LANGUAGE_OPTIONS, PRAYER_PRESETS } from "@/data/prayers";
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
                <div>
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
                <span className={`block h-6 w-6 rounded-full bg-[#0f172A] transition-transform ${settings.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
        </div>
            {/* 2. Personal vs. Shared Blessing Mode */}
            <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-[#f8fafc]/60">
                    Prayer Mode
                </label>
                <div className="grid grid-cols-2 gap-2">
                    {(
                        [
                            { id: 'personal', label: 'Personal'},
                            { id: 'shared', label: 'Shared Blessing'},
                        ] as const
                    ).map((option) => {
                        const active = settings.mode === option.id;
                        return (
                            <button 
                                key={option.id}
                                type="button"
                                onClick={() => onChange({...settings, mode: option.id})}
                                className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors
                                ${active 
                                    ? 'border-[#f59e0b] bg-[#f59e0b]/15 text-[#f59e0b]'
                                    : 'border-[#f8fafc]/15 text-[#f8fafc]/80 hover:border-[#f8fafc]/30'}`}>
                                    {option.label}
                            </button>
                        );
                    })
                    }
                </div>
            </div>
            {/* 3. Language Picker */}
            <div>
                <label className="block text-xs uppercase tracking-wider text-[#f8fafc]/60">
                    Language
                </label>
                <div className="grid grid-cols-3 gap-2">
                    {LANGUAGE_OPTIONS.map((lang) =>{
                        const active = settings.language === lang.code;
                        return (
                            <button 
                                key={lang.code}
                                type="button"
                                onClick={() => onChange({...settings, language: lang.code})}
                                className={`rounded-xl border px-2 py-2.5 text-xs font-medium transition-colors ${
                                    active
                                    ? 'border-[#f59e0b] bg-[#f59e0b]/15 text-[#f59e0b]'
                                    : 'border-[#f8fafc]/15 text-[#f8fafc]/80 hover:border-[#f8fafc]/30'
                                }`}>
                                {lang.label}
                            </button>
                        )
                    })}
                </div>
            </div>
            {/* 4. Prayer Selector(Presets + Custom) */}
                <div>
                    <label className="block text-xs uppercase tracking-wider text-[#f8fafc]/60">Prayer</label>
                    <div>
                        {PRAYER_PRESETS.map((preset) => {
                            const active = settings.selectedPresetId ===preset.id;
                            return (
                                <button
                                    key={preset.id}
                                    type="button"
                                    onClick={() =>
                                        onChange({...settings, selectedPresetId:preset.id})
                                     }
                                    className={`w-full text-left rounded-xl border p-3 transition-colors
                                    ${
                                        active
                                          ? 'border-[#F59E0B] bg-[#F59E0B]/10' 
                                          : 'border-[#F8FAFC]/15 hover:border-[#F8FAFC]/30'
                                    }`}>
                                    <p 
                                       className={`text-sm font-medium ${
                                        active ? 'text-[#F59E0B]':'text-[#F8FAFC]'
                                       }`}>
                                        {preset.title[settings.language]}
                                    </p >
                                    <p className="mt-1 text-xs text-[#F8FAFC]/65 line-clamp-2">{preset.text[settings.language]}</p>
                                </button>
                            )
                        })}
                        {/* Custom Prayer Option */}
                        <button
                            type="button"
                            onClick={() => onChange({...settings, selectedPresetId: 'custom'})}
                            className={`w-full text-left rounded-xl border p-3 transition-colors 
                            ${isCustomSelected 
                                ? 'border-[#F59E0B] bg-[#F59E0B]/10'
                                : 'border-[#F8FAFC]/15 hover:border-[#F8FAFC]/30'
                            }`}>
                            <p className={`text-sm font-medium
                                ${isCustomSelected 
                                    ? 'text-[#F59E0B]' :'text-[#F8FAFC]'
                                }`}>
                                {CUSTOM_PRAYER_LABELS[settings.language].title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#F8FAFC]/65">
                                {CUSTOM_PRAYER_LABELS[settings.language].subtitle}
                            </p>
                        </button>
                        {isCustomSelected && (

                            <textarea 
                                rows={3}
                                value={settings.customPrayer[settings.language]}
                                onChange={(e) =>
                                    onChange({...settings, customPrayer:{...settings.customPrayer,[settings.language]:e.target.value,}},)
                                }
                                placeholder={CUSTOM_PRAYER_LABELS[settings.language].placeholder}
                                className="w-full rounded-xl border border-[#F59E0B]/50 bg-[#0F172A] p-3
                                text-sm text-[#F8FAFC] placeholder:text-[#F8FAFC]/40 focus:border-[#F59E0B] focus:outline-none"/>
                        )}
                    </div>
                </div>
                {/* 5. Go to Keypad */}
                <button
                    type="button"
                    onClick={onOpenKeypad}
                    className="w-full rounded-2xl bg-[#f59e0b] py-3.5 text-sm font-semibold text-[#0f172a] transition-opacity hover:opacity-90">
                    Open 1040 Keypad →
                </button>
            </div>
        )
}
