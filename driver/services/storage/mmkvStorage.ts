import { createMMKV } from "react-native-mmkv";
import type { StateCreator } from "zustand";
import { create as actualCreate } from "zustand";
import { StateStorage, createJSONStorage } from "zustand/middleware";

/* ---------------- MMKV INSTANCE ---------------- */

export const storage = createMMKV({
  id: "app-storage",
  // encryptionKey: "optional-key" // if needed
});

/* ---------------- RESET REGISTRY ---------------- */

const storeResetFns = new Set<() => void>();

/* ---------------- ZUSTAND STORAGE ADAPTER ---------------- */

const mmkvStateStorage: StateStorage = {
  getItem: (name) => {
    try {
      return storage.getString(name) ?? null;
    } catch (err) {
      console.warn(`MMKV get failed for "${name}"`, err);
      storage.remove(name); // correct remove
      return null;
    }
  },

  setItem: (name, value) => {
    try {
      storage.set(name, value);
    } catch (err) {
      console.error(`MMKV set failed for "${name}"`, err);
    }
  },

  removeItem: (name) => {
    try {
      storage.remove(name); // correct remove
    } catch (err) {
      console.error(`MMKV remove failed for "${name}"`, err);
    }
  },
};

/* ---------------- JSON STORAGE FOR ZUSTAND ---------------- */

export const mmkvJSONStateStorage = createJSONStorage(() => mmkvStateStorage);

/* ---------------- CLEAR HELPERS ---------------- */

export const clearAllStorage = () => {
  try {
    storage.clearAll(); // removes all keys
  } catch (err) {
    console.error("Failed to clear MMKV storage", err);
  }
};

export const resetAllStores = () => {
  storeResetFns.forEach((fn) => fn());
};

export const clearEverything = () => {
  clearAllStorage();
  resetAllStores();
};

/* ---------------- CUSTOM CREATE (AUTO RESET) ---------------- */

export const create = <T extends object>() => {
  return (stateCreator: StateCreator<T>) => {
    const store = actualCreate(stateCreator);
    const initialState = store.getState(); // use getState

    storeResetFns.add(() => {
      store.setState(initialState, true);
    });

    return store;
  };
};

/* ---------------- CSRF TOKEN HELPERS ---------------- */

const CSRF_KEY = "csrf-token";

/** Persist CSRF token */
export const setCSRFToken = (token: string) => {
  try {
    storage.set(CSRF_KEY, token);
  } catch (err) {
    console.error("Failed to set CSRF token", err);
  }
};

/** Get CSRF token */
export const getCSRFTokenString = (): string | null => {
  try {
    return storage.getString(CSRF_KEY) ?? null;
  } catch (err) {
    console.error("Failed to get CSRF token", err);
    return null;
  }
};

/** Clear CSRF token */
export const clearCSRFToken = () => {
  try {
    storage.remove(CSRF_KEY); // correct remove
  } catch (err) {
    console.error("Failed to clear CSRF token", err);
  }
};
