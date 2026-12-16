import i18n from "i18next";
import { initReactI18next } from "react-i18next";
void i18n.use(initReactI18next).init({lng:"pl",fallbackLng:"pl",interpolation:{escapeValue:false},resources:{pl:{translation:{home:"Start",news:"Aktualności",announcements:"Komunikaty",archive:"Archiwum",history:"Historia i wydarzenia",calendar:"Kalendarz",galleries:"Galerie",contact:"Kontakt",menu:"Menu główne",skip:"Przejdź do treści"}}}});
