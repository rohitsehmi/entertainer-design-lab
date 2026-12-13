import type { Locale } from "@/lib/i18n/messages";

export const journeySteps = ["discover", "merchant", "offer", "done"] as const;
export type JourneyStep = (typeof journeySteps)[number];

const places = {
  en: [
    {
      id: "north-room",
      category: "dining",
      categoryLabel: "Dining",
      name: "North Room",
      distance: "1.2 km",
      offer: "Two main courses",
      note: "Sample restaurant. Buy one, get one free, from the public FAQ. Not a live offer.",
    },
    {
      id: "low-tide",
      category: "activities",
      categoryLabel: "Activities",
      name: "Low Tide",
      distance: "2.4 km",
      offer: "A second visit",
      note: "Sample activity. Distance is a sample.",
    },
    {
      id: "still-house",
      category: "wellness",
      categoryLabel: "Wellness",
      name: "Still House",
      distance: "3.0 km",
      offer: "A second hour",
      note: "Sample place. Distance is a sample.",
    },
    {
      id: "late-garden",
      category: "hotels",
      categoryLabel: "Hotels",
      name: "Late Garden",
      distance: "4.5 km",
      offer: "A second night",
      note: "Sample hotel. One offer, so the path stays short.",
    },
  ],
  ar: [
    {
      id: "north-room",
      category: "dining",
      categoryLabel: "طعام",
      name: "الغرفة الشمالية",
      distance: "1.2 كم",
      offer: "طبقان رئيسيان",
      note: "مكان توضيحي. الأسئلة الشائعة تقول إن أكثر العروض اشترِ واحداً واحصل على آخر. هذه البطاقة تستخدم ذلك النمط. ليست عرضاً حياً، والمسافة عينة.",
    },
    {
      id: "low-tide",
      category: "activities",
      categoryLabel: "أنشطة",
      name: "الجزر",
      distance: "2.4 كم",
      offer: "زيارة ثانية",
      note: "نشاط توضيحي. نفس نمط الأسئلة الشائعة، مقترح هنا. المسافة عينة.",
    },
    {
      id: "still-house",
      category: "wellness",
      categoryLabel: "عافية",
      name: "البيت الساكن",
      distance: "3.0 كم",
      offer: "ساعة ثانية",
      note: "مكان عافية توضيحي. نفس النمط، مقترح هنا. المسافة عينة.",
    },
    {
      id: "late-garden",
      category: "hotels",
      categoryLabel: "فنادق",
      name: "الحديقة المتأخرة",
      distance: "4.5 كم",
      offer: "ليلة ثانية",
      note: "فندق توضيحي. الأسئلة الشائعة تذكر ثلاثة عروض أساسية لكل تاجر. هذا المفهوم يعرض واحداً ليبقى المسار قصيراً.",
    },
  ],
} as const;

const chrome = {
  en: {
    rail: { discover: "Discovery", merchant: "Merchant", offer: "Offer", done: "Feedback" },
    caption: "Sample places.",
    media: "Wild Wadi",
    place: "Sample place",
    filters: "Category",
    all: "All offers",
    onePlace: "1 place in this sample",
    manyPlaces: "{n} places in this sample",
    back: "Back to discovery",
    again: "Start again",
    choose: "Choose this offer",
    dialogTitle: "Redeem this offer?",
    dialogBody: "Sample redemption. Nothing is sent.",
    dialogError: "It did not go through. Nothing was redeemed.",
    confirm: "Redeem",
    cancel: "Not now",
    pending: "Redeeming",
    successTitle: "Redeemed",
    successBody: "Marked redeemed here. Nothing was sent.",
    empty: "Empty sample",
    emptyTitle: "Nothing in this sample",
    emptyBody: "Nothing in this sample.",
    outcome: "Outcome",
    success: "Success",
    failed: "Failed attempt",
    offline: "Offline",
    errorTitle: "It did not go through",
    errorBody: "Sample failure. Nothing was sent.",
    offlineTitle: "Offline",
    offlineBody: "Sample offline state. Nothing was sent.",
  },
  ar: {
    rail: { discover: "استكشاف", merchant: "التاجر", offer: "العرض", done: "النتيجة" },
    caption: "أماكن توضيحية. ليست تجاراً من التطبيق.",
    media: "Wild Wadi",
    place: "مكان توضيحي",
    filters: "الفئة",
    all: "كل العروض",
    onePlace: "مكان واحد في هذه العينة",
    manyPlaces: "{n} أماكن في هذه العينة",
    back: "العودة إلى الاستكشاف",
    again: "البدء من جديد",
    choose: "اختر هذا العرض",
    dialogTitle: "استرداد هذا العرض؟",
    dialogBody: "استرداد محاكى لمكان توضيحي. لا يُرسل شيء.",
    dialogError: "لم يتم. لم يُسترد شيء.",
    confirm: "استرداد",
    cancel: "ليس الآن",
    pending: "جارٍ الاسترداد",
    successTitle: "تم الاسترداد",
    successBody: "وُسم كمسترد في هذه الدراسة. لم تُرسل معاملة.",
    empty: "عينة فارغة",
    emptyTitle: "لا شيء في هذه العينة",
    emptyBody: "هذا المرشح حالة فارغة مقترحة. ليس فئة من الموقع، وليس شاشة من التطبيق.",
    outcome: "النتيجة",
    success: "نجاح",
    failed: "محاولة فاشلة",
    offline: "دون اتصال",
    errorTitle: "لم يتم",
    errorBody: "فشل محاكى. لم تُرسل معاملة.",
    offlineTitle: "دون اتصال في هذه الدراسة",
    offlineBody: "حالة دون اتصال محاكاة. لم تُرسل معاملة.",
  },
} as const;

export function journeyCopy(locale: Locale) {
  return { places: places[locale], chrome: chrome[locale] };
}

export function sampleCountLabel(count: number, locale: Locale) {
  const line = chrome[locale];
  return count === 1 ? line.onePlace : line.manyPlaces.replace("{n}", String(count));
}

export type JourneyPlace = (typeof places.en)[number];
