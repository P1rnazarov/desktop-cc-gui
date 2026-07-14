import { useTranslation } from "react-i18next";
import Languages from "lucide-react/dist/esm/icons/languages";
import LetterText from "lucide-react/dist/esm/icons/letter-text";
import { normalizeLanguage, saveLanguage, type SupportedLanguage } from "../../../i18n";

type LanguageSelectorProps = {
  rowClassName?: string;
};

const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: SupportedLanguage;
  labelKey: string;
  iconClass: string;
  icon: "languages" | "letter" | "ru";
}> = [
  {
    code: "zh",
    labelKey: "settings.languageZh",
    iconClass: "settings-basic-language-icon-zh",
    icon: "languages",
  },
  {
    code: "en",
    labelKey: "settings.languageEn",
    iconClass: "settings-basic-language-icon-en",
    icon: "letter",
  },
  {
    code: "ru",
    labelKey: "settings.languageRu",
    iconClass: "settings-basic-language-icon-ru",
    icon: "ru",
  },
];

export function LanguageSelector({ rowClassName }: LanguageSelectorProps = {}) {
  const { t, i18n } = useTranslation();
  const currentLanguage = normalizeLanguage(i18n.language);

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    if (newLang === currentLanguage) {
      return;
    }
    void i18n.changeLanguage(newLang);
    saveLanguage(newLang);
  };

  return (
    <div className={`settings-row mb-3 ${rowClassName ?? ""}`.trim()}>
      <div className="settings-label settings-basic-field-header">
        <Languages className="settings-basic-field-icon" aria-hidden />
        <span className="settings-basic-field-label">{t("settings.language")}</span>
      </div>
      <div className="settings-control">
        <div
          className="settings-basic-language-selector"
          role="radiogroup"
          aria-label={t("settings.language")}
        >
          {LANGUAGE_OPTIONS.map((option) => (
            <button
              key={option.code}
              type="button"
              role="radio"
              aria-checked={currentLanguage === option.code}
              className={`settings-basic-language-option ${
                currentLanguage === option.code ? "active" : ""
              }`}
              onClick={() => handleLanguageChange(option.code)}
            >
              <span className={`settings-basic-language-icon ${option.iconClass}`}>
                {option.icon === "letter" ? (
                  <LetterText size={14} />
                ) : option.icon === "ru" ? (
                  <span aria-hidden className="settings-basic-language-ru-mark">
                    RU
                  </span>
                ) : (
                  <Languages size={14} />
                )}
              </span>
              <span>{t(option.labelKey)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
