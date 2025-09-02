import { Language } from '../types';

const translations = {
  [Language.EN]: {
    title: "FREZEER i GEN",
    placeholder: "e.g., A majestic ice castle on a frozen mountain...",
    generate: "Generate",
    generating: "Generating...",
    initialMessage: "Let your imagination run wild.",
    errorMessage: "Oops! Something went wrong. Please try again.",
    toggleLanguage: "Switch to Arabic",
    download: "Download",
    editPlaceholder: "e.g., Add a futuristic helmet to the character...",
    edit: "Edit",
    editing: "Editing...",
  },
  [Language.AR]: {
    title: "فريزر آي جين",
    placeholder: "مثال: قلعة جليدية مهيبة على جبل متجمد...",
    generate: "إنشاء",
    generating: "جاري الإنشاء...",
    initialMessage: "أطلق العنان لمخيلتك.",
    errorMessage: "عفوًا! حدث خطأ ما. يرجى المحاولة مرة أخرى.",
    toggleLanguage: "Switch to English",
    download: "تحميل",
    editPlaceholder: "مثال: أضف خوذة مستقبلية للشخصية...",
    edit: "تعديل",
    editing: "جاري التعديل...",
  },
};

export const useTranslations = (language: Language) => {
  return translations[language];
};
