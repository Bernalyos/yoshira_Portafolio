import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="top" class="hero section">
      <div class="container">
        <div class="hero-grid">
          <div class="hero-main">
            <div class="hero-badges">
              <span class="status-pill">
                <span class="pulse-dot"></span>
                {{ state.copy().hero.availability }}
              </span>
              <span class="tag tag-gold">Cisco CCNA</span>
            </div>

            <p class="eyebrow mono">{{ state.copy().hero.eyebrow }}</p>

            <h1 class="hero-title">
              {{ state.copy().hero.headlineLead }}<span class="accent-phrase">{{ state.copy().hero.headlineItalic }}</span>{{ state.copy().hero.headlineEnd }}
            </h1>

            <p class="hero-sub">{{ state.copy().hero.subheadline }}</p>

            <div class="hero-actions">
              <a href="#projects" class="btn btn-primary">
                {{ state.copy().hero.ctaProjects }}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M5 12h14m-7-7 7 7-7 7"></path>
                </svg>
              </a>
              <a href="#contact" class="btn btn-outline">{{ state.copy().hero.ctaContact }}</a>
              <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/>
                </svg>
                {{ state.copy().hero.ctaGithub }}
              </a>
              <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                LinkedIn ↗
              </a>
            </div>
          </div>

          <aside class="portrait-column" aria-label="Yoshira Barros Portrait">
            <div class="card portrait-frame">
              <div class="portrait-media">
                <img
                  src="images/yoshira-portrait.jpg"
                  alt="Yoshira Skarleth Barros Bernal — Desarrolladora Backend y Full Stack"
                  width="640"
                  height="740"
                  loading="eager"
                />
              </div>
              <div class="portrait-footer">
                <div class="pf-identity">
                  <strong class="pf-name">{{ profile.fullName }}</strong>
                  <span class="pf-role">Backend &amp; Full Stack Developer</span>
                </div>
                <div class="pf-meta">
                  <span class="mono">{{ profile.location }}</span>
                  <span class="tag tag-accent">Hexagonal · Clean Architecture</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div class="pillars-grid">
          @for (pillar of state.copy().hero.pillars; track pillar.label) {
            <div class="card pillar-card">
              <span class="mono pillar-label">{{ pillar.label }}</span>
              <strong class="pillar-value">{{ pillar.value }}</strong>
              <p class="pillar-detail">{{ pillar.detail }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      padding-top: 3.5rem;
      padding-bottom: 3.5rem;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.28fr 0.78fr;
      gap: 3rem;
      align-items: center;
    }
    .hero-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-bottom: 1.25rem;
    }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.3rem 0.8rem;
      border-radius: 6px;
      background: var(--emerald-soft);
      border: 1px solid rgba(4, 120, 87, 0.22);
      color: var(--emerald);
      font-size: 0.78rem;
      font-weight: 600;
    }
    .pulse-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--emerald);
    }
    .eyebrow {
      font-size: 0.76rem;
      letter-spacing: 0.1em;
      color: var(--text-muted);
      margin: 0 0 0.65rem;
      font-weight: 600;
    }
    .hero-title {
      font-size: clamp(2.15rem, 4.1vw, 3.3rem);
      line-height: 1.1;
      letter-spacing: -0.03em;
      margin: 0 0 1.2rem;
      font-weight: 800;
      color: var(--text);
    }
    .accent-phrase {
      color: var(--accent);
    }
    .hero-sub {
      margin: 0 0 1.85rem;
      font-size: 1.03rem;
      color: var(--text-secondary);
      max-width: 58ch;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.7rem;
    }
    .portrait-column {
      display: flex;
      justify-content: flex-end;
    }
    .portrait-frame {
      width: 100%;
      max-width: 370px;
      overflow: hidden;
      padding: 0.75rem;
      background: var(--bg-card);
    }
    .portrait-media {
      aspect-ratio: 4 / 4.25;
      overflow: hidden;
      border-radius: 10px;
      background: var(--bg-elevated);
    }
    .portrait-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 15%;
      display: block;
    }
    .portrait-footer {
      padding: 1rem 0.35rem 0.35rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .pf-identity {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .pf-name {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: var(--text);
    }
    .pf-role {
      font-size: 0.85rem;
      color: var(--text-secondary);
      font-weight: 500;
    }
    .pf-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.45rem;
      padding-top: 0.6rem;
      border-top: 1px solid var(--border);
      font-size: 0.74rem;
      color: var(--text-muted);
    }
    .pillars-grid {
      margin-top: 2.75rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.15rem;
    }
    .pillar-card {
      padding: 1.35rem 1.4rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .pillar-label {
      font-size: 0.71rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
      font-weight: 600;
    }
    .pillar-value {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: var(--text);
    }
    .pillar-detail {
      margin: 0;
      font-size: 0.88rem;
      color: var(--text-muted);
    }
    @media (max-width: 960px) {
      .hero-grid,
      .pillars-grid {
        grid-template-columns: 1fr;
      }
      .portrait-column {
        justify-content: flex-start;
      }
      .portrait-frame {
        max-width: 360px;
      }
    }
  `,
})
export class HeroComponent {
  readonly state = inject(PortfolioStateService);
  readonly profile = PROFILE;
}
