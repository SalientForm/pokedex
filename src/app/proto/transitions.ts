import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router';

/**
 * PROTOTYPE (spike/pok-view-transitions): switches page changes between today's `useDelayNavigate` and two takes on
 * the View Transitions API, so they can be compared in the app. Not for main.
 */
export type TransitionMode = 'today' | 'vt-page' | 'vt-series';

export interface TransitionSettings {
  mode: TransitionMode;
  /** Every page-change animation runs five times slower. */
  slow: boolean;
  /** In the series take, the history column is one element on both pages and moves between them. */
  keepHistory: boolean;
}

const STORAGE_KEY = 'proto-transitions';
const MODES: TransitionMode[] = ['today', 'vt-page', 'vt-series'];

export const supportsViewTransitions = typeof document !== 'undefined' && 'startViewTransition' in document;

function read(): TransitionSettings {
  const fallback: TransitionSettings = { mode: 'today', slow: false, keepHistory: false };
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<TransitionSettings>;
    return {
      mode: MODES.includes(stored.mode as TransitionMode) ? (stored.mode as TransitionMode) : fallback.mode,
      slow: stored.slow === true,
      keepHistory: stored.keepHistory === true,
    };
  } catch {
    return fallback;
  }
}

export const transitionSettings = read();
export const usesViewTransitions = transitionSettings.mode !== 'today';
/** 5 in slow motion, else 1; today's hook multiplies its delay by it, and the CSS reads it as `--vt-slow`. */
export const slowFactor = transitionSettings.slow ? 5 : 1;

/** Saves new settings and reloads, so every module reads them from the start. */
export function saveTransitionSettings(next: TransitionSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.location.reload();
}

/** Puts the settings on <html>, where the transition CSS reads them. */
export function applyTransitionClasses() {
  const html = document.documentElement;
  html.classList.toggle('vt-on', usesViewTransitions);
  html.classList.toggle('vt-page', transitionSettings.mode === 'vt-page');
  html.classList.toggle('vt-series', transitionSettings.mode === 'vt-series');
  html.classList.toggle('vt-keep-history', transitionSettings.keepHistory);
  html.style.setProperty('--vt-slow', String(slowFactor));
}

const section = (path: string) => path.split('/').filter(Boolean)[0] ?? '';

/**
 * `navigate`, asking for a view transition when the take uses one and the path leaves the current page
 * (`/pokedex/…` to `/pokemon/…` or back). Within a page, such as previous and next, nothing animates, as today.
 */
export function usePageNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (to: string) => {
      const leaves = section(to) !== section(pathname);
      navigate(to, usesViewTransitions && leaves ? { viewTransition: true } : undefined);
    },
    [navigate, pathname]
  );
}
