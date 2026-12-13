import { useState, useEffect } from "react";

export type Language = "en" | "ne";

const translations: Record<string, Record<Language, string>> = {
  "nav.home": { en: "Home", ne: "गृहपृष्ठ" },
  "nav.tools": { en: "AI Tools", ne: "एआई उपकरणहरू" },
  "nav.dashboard": { en: "Dashboard", ne: "ड्यासबोर्ड" },
  "nav.about": { en: "About", ne: "हाम्रो बारे" },
  "nav.contact": { en: "Contact", ne: "सम्पर्क" },
  "nav.pricing": { en: "Free Forever", ne: "सबै निःशुल्क" },
  "nav.login": { en: "Login", ne: "लगइन" },
  "nav.signup": { en: "Sign Up", ne: "साइन अप" },
  
  "hero.title": { en: "Empowering Nepali Farmers Through", ne: "नेपाली किसानहरूलाई सशक्त बनाउँदै" },
  "hero.titleHighlight": { en: "Artificial Intelligence", ne: "कृत्रिम बुद्धिमत्ता" },
  "hero.subtitle": { en: "AI-powered solutions to increase productivity, detect diseases early, and maximize your farm profits.", ne: "उत्पादकत्व बढाउन, रोगहरू चाँडै पत्ता लगाउन र खेतीको मुनाफा बढाउन एआई-संचालित समाधानहरू।" },
  "hero.cta1": { en: "Get Started Free", ne: "नि:शुल्क सुरु गर्नुहोस्" },
  "hero.cta2": { en: "Explore Tools", ne: "उपकरणहरू हेर्नुहोस्" },
  
  "tools.title": { en: "AI-Powered Agricultural Tools", ne: "एआई-संचालित कृषि उपकरणहरू" },
  "tools.subtitle": { en: "Cutting-edge AI solutions designed specifically for Nepali farmers", ne: "नेपाली किसानहरूको लागि विशेष रूपमा डिजाइन गरिएका अत्याधुनिक एआई समाधानहरू" },
  
  "stats.farmers": { en: "Farmers Empowered", ne: "सशक्त किसानहरू" },
  "stats.accuracy": { en: "Disease Detection Accuracy", ne: "रोग पत्ता लगाउने शुद्धता" },
  "stats.districts": { en: "Districts Covered", ne: "जिल्लाहरू समेटिएका" },
  "stats.support": { en: "24/7 AI Support", ne: "२४/७ एआई सहायता" },
  
  "testimonials.title": { en: "What Farmers Say", ne: "किसानहरूको भनाइ" },
  
  "pricing.free": { en: "Free", ne: "नि:शुल्क" },
  "pricing.premium": { en: "Premium", ne: "प्रिमियम" },
  "pricing.business": { en: "Business", ne: "व्यवसाय" },
  
  "footer.rights": { en: "All rights reserved.", ne: "सबै अधिकार सुरक्षित।" },
};

export function useLanguage() {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as Language) || "en";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const toggleLanguage = () => setLanguage(prev => prev === "en" ? "ne" : "en");

  return { language, toggleLanguage, t };
}
