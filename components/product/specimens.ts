import type { Locale } from "@/lib/i18n/messages";

/**
 * Sample copy for the component lab.
 * Category names and the UAE 2027 figures were read on the public homepage.
 * Distances, the restaurant name and every redemption line are samples.
 */
export const specimens = {
  en: {
    offer: {
      category: "Dining",
      mediaLabel: "Wild Wadi",
      title: "Two main courses",
      longTitle: "Two main courses with a second line that has to wrap inside the card",
      longPlace: "A sample restaurant with a name long enough to wrap",
      place: "Sample restaurant",
      distance: "1.2 km",
      redeemed: "Redeemed",
      membership: "Membership required",
      loading: "Loading offer",
    },
    membership: {
      name: "UAE 2027",
      amount: "650",
      currency: "AED",
      savings: "Save up to 11,050",
      family: "Add up to 3 family members",
      expired: "Expired",
      required: "Membership required",
      loading: "Loading membership",
    },
    filters: {
      label: "Category",
      options: [
        { id: "all", label: "All offers" },
        { id: "dining", label: "Dining" },
        { id: "activities", label: "Activities" },
        { id: "wellness", label: "Wellness" },
        { id: "hotels", label: "Hotels" },
      ],
    },
    decision: {
      title: "Redeem this offer?",
      body: "Sample offer. Nothing is sent.",
      error: "It did not go through. Nothing was redeemed.",
      confirm: "Redeem",
      cancel: "Not now",
      pending: "Redeeming",
    },
    redemption: {
      success: { title: "Redeemed", body: "Marked redeemed here. Nothing was sent." },
      error: { title: "It did not go through", body: "Nothing was redeemed." },
      pending: { title: "Waiting", body: "The request is still open." },
      offline: { title: "Offline", body: "The redemption was not sent." },
    },
  },
  ar: {
    offer: {
      category: "طعام",
      mediaLabel: "Wild Wadi",
      title: "طبقان رئيسيان",
      longTitle: "طبقان رئيسيان مع سطر ثانٍ يجب أن يلتف داخل البطاقة",
      longPlace: "مطعم توضيحي باسم طويل يكفي لاختبار الالتفاف",
      place: "مطعم توضيحي",
      distance: "1.2 كم",
      redeemed: "تم الاسترداد",
      membership: "العضوية مطلوبة",
      loading: "جارٍ تحميل العرض",
    },
    membership: {
      name: "UAE 2027",
      amount: "650",
      currency: "AED",
      savings: "وفّر حتى 11,050",
      family: "أضف حتى 3 أفراد من العائلة",
      expired: "منتهية",
      required: "العضوية مطلوبة",
      loading: "جارٍ تحميل العضوية",
    },
    filters: {
      label: "الفئة",
      options: [
        { id: "all", label: "كل العروض" },
        { id: "dining", label: "طعام" },
        { id: "activities", label: "أنشطة" },
        { id: "wellness", label: "عافية" },
        { id: "hotels", label: "فنادق" },
      ],
    },
    decision: {
      title: "استرداد هذا العرض؟",
      body: "قرار مقترح لعرض توضيحي. هذه ليست شاشة من التطبيق.",
      error: "لم يتم الأمر. لم يُسترد شيء.",
      confirm: "استرداد",
      cancel: "ليس الآن",
      pending: "جارٍ الاسترداد",
    },
    redemption: {
      success: { title: "تم الاسترداد", body: "العرض التوضيحي معلّم كمسترد. لم تُرسل أي عملية." },
      error: { title: "لم يتم الأمر", body: "لم يُسترد شيء." },
      pending: { title: "بانتظار", body: "الطلب ما زال مفتوحاً." },
      offline: { title: "غير متصل", body: "لم يُرسل الاسترداد." },
    },
  },
} as const;

export function specimenFor(locale: Locale) {
  return specimens[locale];
}
