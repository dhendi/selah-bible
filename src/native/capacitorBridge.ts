import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { globalStore } from '../store/useStudyStore';

let initialized = false;

export async function syncNativeStatusBar(sanctuaryMode: boolean): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await StatusBar.setStyle({
      style: sanctuaryMode ? Style.Dark : Style.Light,
    });
    if (Capacitor.getPlatform() === 'android') {
      await StatusBar.setBackgroundColor({
        color: sanctuaryMode ? '#171411' : '#FBF8F1',
      });
    }
  } catch {
    // Ignore unsupported status bar environments
  }
}

export async function shareWithNativeFallback(payload: {
  title: string;
  text: string;
  url?: string;
}): Promise<'shared' | 'copied' | 'failed'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(payload);
      void triggerLightHaptic();
      return 'shared';
    } catch {
      // User cancelled or Web Share unavailable; fall through to clipboard
    }
  }

  const combined = payload.url ? `${payload.text}\n\n${payload.url}` : payload.text;
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(combined);
      void triggerLightHaptic();
      return 'copied';
    } catch {
      return 'failed';
    }
  }
  return 'failed';
}

export async function initNativeShell(): Promise<void> {
  if (initialized || !Capacitor.isNativePlatform()) return;
  initialized = true;

  await syncNativeStatusBar(Boolean(globalStore.getPreferences().sanctuaryMode));

  try {
    await CapApp.addListener('backButton', () => {
      const handled = globalStore.handleNativeBack();
      if (!handled) {
        CapApp.exitApp();
      }
    });
  } catch (err) {
    console.warn('Back button listener init skipped:', err);
  }

  try {
    await SplashScreen.hide({ fadeOutDuration: 250 });
  } catch (err) {
    console.warn('SplashScreen hide skipped:', err);
  }
}

export async function triggerLightHaptic(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Ignore unsupported haptic hardware
  }
}
