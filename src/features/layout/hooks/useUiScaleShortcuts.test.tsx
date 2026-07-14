// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { AppSettings } from "../../../types";
import { useUiScaleShortcuts } from "./useUiScaleShortcuts";

const isTauriMock = vi.hoisted(() => vi.fn());
const setZoomMock = vi.hoisted(() => vi.fn());
const getCurrentWebviewMock = vi.hoisted(() => vi.fn(() => ({ setZoom: setZoomMock })));

vi.mock("@tauri-apps/api/core", () => ({
  isTauri: isTauriMock,
}));

vi.mock("@tauri-apps/api/webview", () => ({
  getCurrentWebview: getCurrentWebviewMock,
}));

const settings = {
  uiScale: 1,
  increaseUiScaleShortcut: "cmd+=",
  decreaseUiScaleShortcut: "cmd+-",
  resetUiScaleShortcut: "cmd+0",
} as AppSettings;

describe("useUiScaleShortcuts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setZoomMock.mockResolvedValue(undefined);
  });

  it("skips the Tauri webview API in a browser preview", () => {
    isTauriMock.mockReturnValue(false);

    renderHook(() =>
      useUiScaleShortcuts({
        settings,
        setSettings: vi.fn(),
        saveSettings: vi.fn(),
      }),
    );

    expect(getCurrentWebviewMock).not.toHaveBeenCalled();
  });

  it("applies the scale through the current Tauri webview", () => {
    isTauriMock.mockReturnValue(true);

    renderHook(() =>
      useUiScaleShortcuts({
        settings,
        setSettings: vi.fn(),
        saveSettings: vi.fn(),
      }),
    );

    expect(setZoomMock).toHaveBeenCalledWith(1);
  });
});
