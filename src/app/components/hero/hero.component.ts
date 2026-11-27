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
              <span class="tag tag-gold">Cisco CCNA · Backend Focus</span>
            </div>

            <p class="eyebrow mono">{{ state.copy().hero.eyebrow }}</p>

            <h1 class="hero-title">
              {{ state.copy().hero.headlineLead }}<span class="serif-italic accent-word">{{ state.copy().hero.headlineItalic }}</span>{{ state.copy().hero.headlineEnd }}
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
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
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
                <div class="portrait-gradient"></div>
                <div class="portrait-caption">
                  <span class="mono caption-tag">BACKEND &amp; ARCHITECTURE</span>
                  <strong class="caption-name">{{ profile.fullName }}</strong>
                  <span class="mono caption-loc">{{ profile.location }}</span>
                </div>
              </div>

              <div class="spec-strip">
                <div class="spec-line">
                  <span class="mono key">architecture:</span>
                  <span class="mono val accent-val">Hexagonal · Clean · Microservices</span>
                </div>
                <div class="spec-line">
                  <span class="mono key">coreStack:</span>
                  <span class="mono val">Java Spring Boot · PHP Laravel · Angular</span>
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
      padding-top: 4rem;
      padding-bottom: 4rem;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.85fr;
      gap: 2.5rem;
      align-items: center;
    }
    .hero-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-bottom: 1.35rem;
    }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.34rem 0.85rem;
      border-radius: 999px;
      background: var(--emerald-soft);
      border: 1px solid rgba(52, 211, 153, 0.32);
      color: var(--emerald);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--emerald);
      box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.22);
    }
    .eyebrow {
      font-size: 0.78rem;
      letter-spacing: 0.14em;
      color: var(--text-muted);
      margin: 0 0 0.7rem;
    }
    .hero-title {
      font-family: 'Syne', sans-serif;
      font-size: clamp(2.4rem, 4.8vw, 4.05rem);
      line-height: 1.04;
      letter-spacing: -0.03em;
      margin: 0 0 1.25rem;
      font-weight: 800;
    }
    .accent-word {
      color: var(--accent);
      font-size: 1.12em;
    }
    .hero-sub {
      margin: 0 0 2rem;
      font-size: 1.06rem;
      color: var(--text-secondary);
      max-width: 58ch;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .portrait-column {
      display: flex;
      justify-content: center;
    }
    .portrait-frame {
      width: 100%;
      max-width: 410px;
      overflow: hidden;
      border-color: var(--border-strong);
      background: var(--bg-code);
    }
    .portrait-media {
      position: relative;
      aspect-ratio: 4 / 4.45;
      overflow: hidden;
    }
    .portrait-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 16%;
      display: block;
    }
    .portrait-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(11, 10, 15, 0.94) 4%,
        rgba(11, 10, 15, 0.35) 38%,
        transparent 68%
      );
    }
    .portrait-caption {
      position: absolute;
      left: 1.25rem;
      right: 1.25rem;
      bottom: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      color: #f8f5f8;
    }
    .caption-tag {
      font-size: 0.68rem;
      letter-spacing: 0.12em;
      color: #ff6b9d;
      font-weight: 600;
    }
    .caption-name {
      font-family: 'Syne', sans-serif;
      font-size: 1.05rem;
      line-height: 1.2;
    }
    .caption-loc {
      font-size: 0.74rem;
      color: #c2b9ce;
    }
    .spec-strip {
      padding: 0.95rem 1.2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      color: #ece6f2;
    }
    .spec-line {
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }
    .key {
      font-size: 0.7rem;
      color: #f5b895;
    }
    .val {
      font-size: 0.77rem;
      color: #e4dce9;
    }
    .accent-val {
      color: #ff6b9d;
    }
    .pillars-grid {
      margin-top: 3rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.15rem;
    }
    .pillar-card {
      padding: 1.35rem 1.45rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
    }
    .pillar-label {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--accent);
    }
    .pillar-value {
      font-family: 'Syne', sans-serif;
      font-size: 1.05rem;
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
      .portrait-frame {
        max-width: 380px;
      }
    }
  `,
})
export class HeroComponent {
  readonly state = inject(PortfolioStateService);
  readonly profile = PROFILE;
}
