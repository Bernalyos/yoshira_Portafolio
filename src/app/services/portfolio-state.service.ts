import { Injectable, computed, effect, signal } from '@angular/core';
import { Lang, PROFILE, UI_COPY } from '../data/portfolio.data';

@Injectable({ providedIn: 'root' })
export class PortfolioStateService {
  readonly lang = signal<Lang>('es');
  readonly theme = signal<'dark' | 'light'>('light');
  readonly copiedEmail = signal(false);

  readonly copy = computed(() => UI_COPY[this.lang()]);

  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', currentTheme);
        document.documentElement.lang = this.lang();
      }
    });
  }

  toggleLang(): void {
    this.lang.update((l) => (l === 'es' ? 'en' : 'es'));
  }

  toggleTheme(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  async copyEmail(): Promise<void> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        this.copiedEmail.set(true);
        setTimeout(() => this.copiedEmail.set(false), 2600);
      } catch {
        this.copiedEmail.set(false);
      }
    }
  }
}
