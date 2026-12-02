/**
 * OpenU Quest — Folder 00: Declarative Hash & Deep-Link Router
 * קובץ: src/core/app.router.js
 *
 * תפקיד:
 * מנתב בין 6 מסכי הליבה של האפליקציה ותומך ב-Deep Links עבור Web, PWA ו-Android Capacitor:
 * - #/map?course=20594_os&world=2
 * - #/arena?game=G02
 * - #/fsrs
 * - #/social
 * - #/arch
 * - #/code
 * - openuquest://auth-callback (Supabase OAuth Redirect)
 */

import { appStore } from './state.store.js';

export class OpenUQuestRouter {
  constructor(store = appStore) {
    this.store = store;
    this.validViews = new Set(['map', 'arena', 'fsrs', 'social', 'arch', 'code']);
  }

  init() {
    window.addEventListener('hashchange', () => this.handleHashChange());
    this.handleHashChange();
  }

  navigate(view, params = {}) {
    if (!this.validViews.has(view)) view = 'map';
    const searchParams = new URLSearchParams(params).toString();
    const nextHash = searchParams ? `#/${view}?${searchParams}` : `#/${view}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      this.store.setView(view, params);
    }
  }

  handleHashChange() {
    const raw = window.location.hash.replace(/^#\/?/, '') || 'map';
    const [viewPart, queryPart] = raw.split('?');
    const view = this.validViews.has(viewPart) ? viewPart : 'map';
    const params = Object.fromEntries(new URLSearchParams(queryPart || ''));
    this.store.setView(view, params);
  }
}

export const appRouter = new OpenUQuestRouter();
