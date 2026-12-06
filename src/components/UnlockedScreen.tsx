'use client';

import { LANGUAGE_OPTIONS } from "@/data/prayers";
import { GateSettings, UnlockReason } from "@/types/prayerGate";

interface UnlockedScreenProps {
    settings: GateSettings;
    unlockReason: UnlockReason;
    onLockAgain: () => void;
    onOpenSettings:() => void;
}

const REASON_LABELS: Record<UnlockReason, { title: string; subtitle: string}> = {
    voice: {
        title: 'Unlocked by Voice Prayer',
        subtitle: "Your spoken prayer was recognized. Have a blessed day.",
    },
    manual: {
        title: 'Unlocked After Prayer',
        subtitle: 'Thank You for pausing to pray before unlocking.'
    },
    bypass: {
        title: 'Urgent Bypass Used',
        subtitle: 'Gate exited immediately for urgent access.',
    },
    direct: {
        title: 'Unlocked Directly',
        subtitle: 'The 1040 Prayer Gate is currently OFF in Settings. ',
    },
};

export default function UnlockedScreen({
    settings,
    unlockReason,
    onLockAgain,
    onOpenSettings,
}: UnlockedScreenProps){
    const status = REASON_LABELS[unlockReason];
    const languageLabel = LANGUAGE_OPTIONS.find((l) =>l.code === settings.language)?.label ??'English';
     return (
        <div className="space-y-6 py-4 text-center">
            {/* Checkmark Badge */}
            <div className="mx-auto flex h-16 w-16 items-center  justify-center rounded-full border border-[#F59E0B]/50 bg-[#F59E0B]/15 text-2xl text-[#F59E0B]">
                ✓
            </div>
             {/* Unlock Confirmation */}
             <div className="space-y-2">
                <h2 className="text-xl font-semibold text-[#F8FAFC]">
                    {status.title}
                </h2>
                <p className="rounded-2xl border border-[#f8fafc]/15 bg-[#F8FAFC]/5 p-4 text-[#F8FAFC]/75 space-y-1">{status.subtitle}</p>
             </div>

             {/* Active session Summary */}
             <div className="rounded-2xl border border-[#F8FAFC]/15 bg-[#F8FAFC]/5 p-4 text-xs text-[#F8FAFC]/75 space-y-1">
                <p>
                    Mode:{' '}
                    <span className="font-medium text-[#F59E0B]">
                        {settings.mode == 'shared' ? 'Shared Blessing': 'Personal'}
                    </span>
                </p>
                <p>
                    Language:{''}
                    <span className="font-medium text-[#F59E0B]">{languageLabel}</span>
                </p>
             </div>

             {/* Actions */}
             <div className="space-y-3 pt-2">
                <button 
                    type="button"
                    onClick={onLockAgain}
                    className="w-full rounded-2xl bg-[#F59E0B] py-3.5 text-sm font-semibold text-[#0F172A] transition-opacity hover:opacity-90">
                    Lock Again (Test Keypad)
                </button>
                <button 
                    type="button"
                     onClick={onOpenSettings}
                     className="w-full rounded-xl border border-[#F8FAFC]/20 py-3 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#F59E0B] hover:text-[#F59E0B]">
                    Open Settings
                </button>
             </div>
        </div>
     )
}