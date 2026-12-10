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

//Curated 10/40 Window nation & Joshua Project statistics
export interface JoshuaNation {
    id: string;
    name: string;
    region: string;
    lat: number;
    lng: number;
    population: number;
    percentUnreached: number;
    percentEvangelical: number;
    primaryLanguage: string;
    primaryReligion: string;
    salvationPrayer: Record<Language, string>;
}


export type ScreenState = 'settings' | 'keypad' | 'prayer' | 'unlocked';

// User preference stored fo the prayer gate
export interface GateSettings{
 enabled: boolean;//Off by default
 mode: PrayerMode;
 language: Language;
 selectedPresetId: string;
 customPrayer: Record<Language,string>;
 sharedTarget: string;
 selectedNationId: string;
 voiceCheckEnable: boolean;  // Optional voice check (Off by default)
 alarm1040Enabled: boolean;  //10:40 AM reminder (Off by default)
 alarm1040Pmenabled: boolean;  // Optional 10:40 PM reminder (Off by default)
 audioPrayerEnabled: boolean;  // Optional spoken audio prayer (Off by default)
}
export type UnlockReason = 'voice' | 'manual' | 'bypass' | 'direct';