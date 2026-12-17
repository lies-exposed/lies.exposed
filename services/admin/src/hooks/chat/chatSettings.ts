import { type AIProvider } from "@liexp/ui/lib/components/Chat/ProviderSelector.js";

const SETTINGS_KEY = "chat:settings";

export interface ChatSettings {
  provider: AIProvider | null;
  model: string | null;
  autoCompact: boolean;
}

export const loadSettings = (): ChatSettings => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw)
      return {
        provider: null,
        model: null,
        autoCompact: false,
        ...JSON.parse(raw),
      };
  } catch {
    // ignore parse errors
  }
  return {
    provider: null,
    model: null,
    autoCompact: false,
  };
};

export const saveSettings = (patch: Partial<ChatSettings>) => {
  try {
    const current = loadSettings();
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ ...current, ...patch }),
    );
  } catch {
    // ignore write errors
  }
};
