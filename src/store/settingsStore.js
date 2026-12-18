import { create } from 'zustand';
import { wallpapers } from '../constants/wallpaperConfig';

const WALLPAPER_KEY = 'selectedWallpaper';
const THEME_KEY = 'theme';
const BRIGHTNESS_KEY = 'brightness';

const DEFAULT_WALLPAPER = 'grainy-blue';
const DEFAULT_THEME = 'light';
const DEFAULT_BRIGHTNESS = 100;

const getStoredWallpaper = () => {
    const stored = localStorage.getItem(WALLPAPER_KEY);
    return wallpapers.some((w) => w.id === stored) ? stored : DEFAULT_WALLPAPER;
};

const getStored = (key, fallback) => {
    return localStorage.getItem(key) || fallback;
};

export const useSettingsStore = create((set) => ({
    selectedWallpaper: getStoredWallpaper(),
    theme: getStored(THEME_KEY, DEFAULT_THEME),
    brightness: Number(getStored(BRIGHTNESS_KEY, DEFAULT_BRIGHTNESS)),

    setWallpaper: (wallpaperId) => {
        localStorage.setItem(WALLPAPER_KEY, wallpaperId);
        set({ selectedWallpaper: wallpaperId });
    },

    setTheme: (theme) => {
        localStorage.setItem(THEME_KEY, theme);
        set({ theme });
    },

    setBrightness: (value) => {
        localStorage.setItem(BRIGHTNESS_KEY, value);
        set({ brightness: value });
    },
}));