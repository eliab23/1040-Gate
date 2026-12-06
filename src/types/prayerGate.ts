// support languages
export type Language = 'en' | 'am' | 'om';
// personal focus vs praying a shared blessing
export type PrayerMode = 'personal' | 'shared';

// The 4 main screen
export interface PrayerPreset {
    id: string;
    title:Record<Language, string>;
    text: Record<Language, string>;
}
export type ScreenState = 'settings' | 'keypad' | 'prayer' | 'unlocked';

// User preference stored fo the prayer gate
export interface GateSettings{
 enabled: boolean;//Off by default
 mode: PrayerMode;
 language: Language;
 selectedPresetId: string;
 customPrayer: Record<Language,string>;
}
export type UnlockReason = 'voice' | 'manual' | 'bypass' | 'direct';