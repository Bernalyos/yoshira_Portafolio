import { Component, inject, signal } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <header class="site-header">
      <div class="container nav-inner">
        <a href="#top" class="brand" aria-label="Yoshira Barros Home">
          <span class="brand-mark">{{ profile.initials }}</span>
          <span class="brand-name">{{ profile.shortName }}</span>
        </a>

        <nav class="nav-links" [class.open]="menuOpen()" aria-label="Primary">
          <a href="#about" (click)="closeMenu()">{{ state.copy().nav.about }}</a>
          <a href="#architecture" (click)="closeMenu()">{{ state.copy().nav.architecture }}</a>
          <a href="#projects" (click)="closeMenu()">{{ state.copy().nav.projects }}</a>
          <a href="#experience" (click)="closeMenu()">{{ state.copy().nav.experience }}</a>
          <a href="#skills" (click)="closeMenu()">{{ state.copy().nav.skills }}</a>
          <a href="#contact" class="nav-cta" (click)="closeMenu()">{{ state.copy().nav.contact }}</a>
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="pill-btn mono"
            (click)="state.toggleLang()"
            [attr.aria-label]="state.lang() === 'es' ? 'Switch to English' : 'Cambiar a Español'"
          >
            {{ state.lang() === 'es' ? 'EN' : 'ES' }}
          </button>

          <button
            type="button"
            class="pill-btn icon-only"
            (click)="state.toggleTheme()"
            [attr.aria-label]="state.theme() === 'dark' ? 'Activate light theme' : 'Activate dark theme'"
          >
            @if (state.theme() === 'dark') {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="4"></circle>
                <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
              </svg>
            } @else {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
              </svg>
            }
          </button>

          <button
            type="button"
            class="pill-btn icon-only mobile-toggle"
            (click)="menuOpen.set(!menuOpen())"
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              @if (menuOpen()) {
                <path d="M18 6 6 18M6 6l12 12"></path>
              } @else {
                <path d="M4 7h16M4 12h16M4 17h16"></path>
              }
            </svg>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: var(--nav-bg);
      backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      height: 72px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 0.7rem;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .brand-mark {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, var(--accent), var(--accent-deep));
      color: #fff;
      font-size: 0.9rem;
      box-shadow: 0 8px 20px -6px rgba(244, 63, 122, 0.5);
    }
    .brand-name {
      font-size: 1rem;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--text-secondary);
    }
    .nav-links a:hover {
      color: var(--text);
    }
    .nav-cta {
      padding: 0.45rem 0.95rem;
      border-radius: 999px;
      background: var(--accent-soft);
      border: 1px solid var(--border-strong);
      color: var(--accent) !important;
      font-weight: 600;
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .pill-btn {
      height: 36px;
      padding: 0 0.8rem;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text);
      font-size: 0.78rem;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
    .pill-btn:hover {
      border-color: var(--border-strong);
    }
    .icon-only {
      width: 36px;
      padding: 0;
    }
    .mobile-toggle {
      display: none;
    }
    @media (max-width: 900px) {
      .mobile-toggle {
        display: inline-flex;
      }
      .nav-links {
        position: fixed;
        top: 72px;
        left: 0;
        right: 0;
        flex-direction: column;
        align-items: flex-start;
        padding: 1.5rem;
        gap: 1rem;
        background: var(--bg-elevated);
        border-bottom: 1px solid var(--border);
        display: none;
      }
      .nav-links.open {
        display: flex;
      }
    }
  `,
})
export class NavbarComponent {
  readonly state = inject(PortfolioStateService);
  readonly profile = PROFILE;
  readonly menuOpen = signal(false);

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
