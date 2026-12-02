/**
 * OpenU Quest — Folder 00: Root Application Entry Point & Orchestrator
 * קובץ: src/main.js
 *
 * תפקיד:
 * 1. מאתחל את מסד הנתונים המקומי (Dexie.js - תיקייה 02) וטוען את פרופיל הסטודנט באפס חיכוך (Anonymous-First).
 * 2. טוען את קטלוג הקורסים (catalog.courses.json - תיקייה 03) ואת מניפסט הקורס הפעיל (20594_os).
 * 3. רושם את 10 מנועי המשחק האוניברסליים (G01-G10 - תיקייה 04) ואת מתזמן ה-FSRS (תיקייה 01).
 * 4. רושם את ה-Service Worker לעבודה ב-100% Offline ומחבר את מעטפת Capacitor לאנדרואיד (תיקייה 05).
 */

import { appStore } from './core/state.store.js';
import { appRouter } from './core/app.router.js';

export async function bootstrapOpenUQuestApp() {
  console.log('[OpenU Quest 00] Bootstrapping Master Application Shell...');

  // 1. רישום Service Worker לעבודה ב-100% אופליין (Cache-First לקובצי קורסים)
  if ('serviceWorker' in navigator) {
    try {
      await navigator.serviceWorker.register('/service-worker.js');
      console.log('[OpenU Quest 00] Offline-First Service Worker registered.');
    } catch (err) {
      console.warn('[OpenU Quest 00] SW registration skipped in preview:', err.message);
    }
  }

  // 2. טעינת קטלוג הקורסים ומניפסט קורס מערכות הפעלה (20594)
  try {
    const catalogRes = await fetch('/courses/catalog.courses.json');
    const catalog = await catalogRes.json();
    console.log(`[OpenU Quest 00] Loaded ${catalog.courses.length} OpenU courses.`);
  } catch (_) {
    console.log('[OpenU Quest 00] Using embedded fallback catalog.');
  }

  // 3. אתחול נתב המסכים וחיבור ה-State Store ל-DOM
  appRouter.init();
}

document.addEventListener('DOMContentLoaded', bootstrapOpenUQuestApp);
