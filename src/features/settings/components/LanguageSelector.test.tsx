// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { LanguageSelector } from "./LanguageSelector";
import { saveLanguage } from "../../../i18n";

const changeLanguageMock = vi.fn();
const useTranslationMock = vi.fn(() => ({
  t: (key: string) => {
    const dict: Record<string, string> = {
      "settings.language": "Language",
      "settings.languageZh": "中文",
      "settings.languageEn": "English",
      "settings.languageRu": "Русский",
    };
    return dict[key] ?? key;
  },
  i18n: {
    language: "zh",
    changeLanguage: changeLanguageMock,
  },
}));

vi.mock("react-i18next", () => ({
  useTranslation: () => useTranslationMock(),
}));

vi.mock("../../../i18n", () => ({
  saveLanguage: vi.fn(),
  normalizeLanguage: (lang: string | undefined) => {
    const lower = (lang ?? "zh").toLowerCase();
    if (lower.startsWith("en")) return "en";
    if (lower.startsWith("ru")) return "ru";
    return "zh";
  },
}));

describe("LanguageSelector", () => {
  beforeEach(() => {
    changeLanguageMock.mockReset();
    vi.mocked(saveLanguage).mockReset();
    useTranslationMock.mockImplementation(() => ({
      t: (key: string) => {
        const dict: Record<string, string> = {
          "settings.language": "Language",
          "settings.languageZh": "中文",
          "settings.languageEn": "English",
          "settings.languageRu": "Русский",
        };
        return dict[key] ?? key;
      },
      i18n: {
        language: "zh",
        changeLanguage: changeLanguageMock,
      },
    }));
  });
  afterEach(() => {
    cleanup();
  });

  it("renders three icon+text language buttons", () => {
    render(<LanguageSelector />);

    expect(screen.getByRole("radio", { name: "中文" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "English" })).toBeTruthy();
    expect(screen.getByRole("radio", { name: "Русский" })).toBeTruthy();
  });

  it("switches language when clicking inactive option", () => {
    render(<LanguageSelector />);

    fireEvent.click(screen.getByRole("radio", { name: "English" }));

    expect(changeLanguageMock).toHaveBeenCalledWith("en");
    expect(saveLanguage).toHaveBeenCalledWith("en");
  });

  it("switches to Russian when clicking Russian option", () => {
    render(<LanguageSelector />);

    fireEvent.click(screen.getByRole("radio", { name: "Русский" }));

    expect(changeLanguageMock).toHaveBeenCalledWith("ru");
    expect(saveLanguage).toHaveBeenCalledWith("ru");
  });

  it("does not trigger change when clicking current language", () => {
    render(<LanguageSelector />);

    fireEvent.click(screen.getByRole("radio", { name: "中文" }));

    expect(changeLanguageMock).not.toHaveBeenCalled();
    expect(saveLanguage).not.toHaveBeenCalled();
  });
});
