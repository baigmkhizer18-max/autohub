import { createContext, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_SETTINGS,
  fetchDealershipSettings,
  updateDealershipSettings,
} from '../services/settingsService';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDealershipSettings()
      .then((data) => setSettings(data))
      .finally(() => setLoading(false));
  }, []);

  const saveSettings = async (updates) => {
    const saved = await updateDealershipSettings(updates);
    setSettings((prev) => ({ ...prev, ...saved }));
    return saved;
  };

  return (
    <SettingsContext.Provider value={{ settings, loading, saveSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
