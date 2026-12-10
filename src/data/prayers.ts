import { GateSettings, Language, PrayerPreset } from "@/types/prayerGate"

export const LANGUAGE_OPTIONS: {
    code:Language;
    label: string;
    speechLang: string;
}[] = [
    { code: 'en', label: 'English', speechLang:'en-US'},
    { code: 'am', label: 'አማርኛ (Amharic)', speechLang: 'am-ET'},
    { code: 'om', label: 'Afaan Oromo', speechLang: 'om-ET'},
];

export const PRAYER_PRESETS: PrayerPreset[] = [
    {
        id: 'gospel-reach',
        title: {
            en:'Reach the 10/40 Window with the Gospel',
            am: 'ወንጌል ለ10/40 ክልል እንዲደርስ',
            om: 'Wangeelli Naannoo 10/40 Akka Gahuuf',
        },
        text:{
            en: 'Lord Jesus, send Your Gospel to every nation in the 10/40 Window so that all may hear the Good News and believe in You. Amen.',
            am: 'ጌታ ኢየሱስ ሆይ፣ ሁሉም የምሥራቹን ሰምተው በአንተ ያምኑ ዘንድ ወንጌልህን በ10/40 ክልል ወዳሉ ሕዝቦች ሁሉ ላክ። አሜን።',
            om: 'Yaa Gooftaa Yesuus, namoonni hundi misiraachoo dhagahanii sitti akka amananiif Wangeela kee saba naannoo 10/40 hundaan gahi. Ameen.',
        },
    },
        {
        id: 'know-jesus',
        title: {
            en: 'Open Hearts to Know Jesus',
            am: 'ኢየሱስን ለማወቅ ልቦች እንዲከፈቱ',
            om: 'Yesuusiin Beekuuf Garaan Akka Banamu',
            },
        text: {
            en: 'Father, open the eyes and hearts of those who have never heard of Jesus, that they may know Him as the Way, the Truth, and the Life. Amen.',
            am: 'አባት ሆይ፣ ስለ ኢየሱስ ሰምተው የማያውቁትን ዓይኖችና ልቦች ክፈት፤ እርሱንም መንገድ፣ እውነትና ሕይወት አድርገው ያውቁት ዘንድ እርዳቸው። አሜን።',
            om: 'Yaa Abbaa, ijaa fi garaa warra waa’ee Yesuus hin dhageenyee bani; inni karaa, dhugaa fi jireenya ta’uu isaa akka beekaniif gargaari. Ameen.',
            },
    },
    {
        id: 'only-savior',
        title: {
            en: 'Accept Jesus as the Only Savior',
            am: 'ኢየሱስን ብቸኛ አዳኝ አድርጎ መቀበል',
            om: 'Yesuusiin Fayyisaa Tokkicha Ta’uu Isaa Fudhachuu',
            },
        text: {
            en: 'Jesus Christ, I believe You are the Son of God who died and rose again; draw many to repent and accept You as their only Savior. Amen.',
            am: 'ኢየሱስ ክርስቶስ ሆይ፣ የሞትከውና የተነሣኸው የእግዚአብሔር ልጅ መሆንህን አምናለሁ፤ ብዙዎች ንስሐ ገብተው አንተን ብቸኛ አዳኛቸው አድርገው እንዲቀበሉ ሳባቸው። አሜን።',
            om: 'Yaa Yesuus Kiristoos, ati Ilma Waaqayyoo isa du’ee ka’e ta’uu kee nan amana; namoonni hedduun yaada garaa geddaratanii si Fayyisaa isaanii tokkicha godhanii akka fudhatan gara keetti harkisi. Ameen.',
            },
    },
];
export const CUSTOM_PRAYER_LABELS:Record<Language,
{title: string; subtitle:string; placeholder:string}>
= {
    en:{
        title: 'Custom Prayer',
        subtitle: 'Write your own prayer text',
        placeholder: 'Write your custom prayer in English...',
    },
    am: {
        title: 'የግል ጸሎት',
        subtitle: 'የራስዎን ጸሎት በአማርኛ ይጻፉ',
        placeholder: 'የራስዎን ጸሎት በአማርኛ እዚህ ይጻፉ...',
   },
   om: {
        title: 'Kadhaa Dhuunfaa',
        subtitle: 'Barreeffama kadhaa keessanii barreessaa',
        placeholder: 'Kadhaa keessan Afaan Oromootiin asitti barreessaa...',
    },
}

export const DEFAULT_SETTINGS: GateSettings = {
    enabled: false,
    mode: 'personal',
    language: 'en',
    selectedPresetId: 'only-savior',
    customPrayer: {
        en: '',
        am: '',
        om: '',
    },
    sharedTarget: '10/40 Window Nations',
    selectedNationId: 'ethiopia',
    voiceCheckEnable: false,
    alarm1040Enabled: false,
    alarm1040Pmenabled: false,
    audioPrayerEnabled: false,
};
