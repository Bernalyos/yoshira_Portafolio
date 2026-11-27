import { Component, inject } from '@angular/core';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="section-header">
          <span class="kicker">{{ state.copy().about.kicker }}</span>
          <h2 class="section-title">{{ state.copy().about.title }}</h2>
        </div>

        <div class="about-grid">
          <div class="card about-story">
            @for (paragraph of state.copy().about.paragraphs; track $index) {
              <p class="story-p">{{ paragraph }}</p>
            }

            <div class="credentials-row">
              @for (item of state.copy().about.credentials; track item.label) {
                <div class="cred-item">
                  <span class="mono cred-label">{{ item.label }}</span>
                  <span class="cred-value">{{ item.value }}</span>
                </div>
              }
            </div>
          </div>

          <div class="traits-col">
            <h3 class="traits-heading">{{ state.copy().about.traitsTitle }}</h3>
            <div class="traits-stack">
              @for (trait of state.copy().about.traits; track trait.title; let idx = $index) {
                <div class="card card-interactive trait-card">
                  <span class="mono trait-index">0{{ idx + 1 }}</span>
                  <div>
                    <h4 class="trait-title">{{ trait.title }}</h4>
                    <p class="trait-detail">{{ trait.detail }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about-grid {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 1.75rem;
      align-items: start;
    }
    .about-story {
      padding: 2rem;
    }
    .story-p {
      margin: 0 0 1.1rem;
      color: var(--text-secondary);
      font-size: 1rem;
    }
    .credentials-row {
      margin-top: 1.75rem;
      padding-top: 1.4rem;
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
    }
    .cred-item {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }
    .cred-label {
      font-size: 0.7rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
    }
    .cred-value {
      font-size: 0.88rem;
      font-weight: 600;
    }
    .traits-heading {
      font-family: 'Syne', sans-serif;
      font-size: 1.1rem;
      margin: 0 0 1rem;
    }
    .traits-stack {
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
    }
    .trait-card {
      padding: 1.25rem 1.35rem;
      display: flex;
      align-items: flex-start;
      gap: 1rem;
    }
    .trait-index {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      background: var(--accent-soft);
      border: 1px solid var(--border-strong);
      color: var(--accent);
      font-size: 0.8rem;
      font-weight: 600;
    }
    .trait-title {
      margin: 0 0 0.25rem;
      font-size: 1rem;
      font-family: 'Syne', sans-serif;
    }
    .trait-detail {
      margin: 0;
      color: var(--text-muted);
      font-size: 0.9rem;
    }
    @media (max-width: 900px) {
      .about-grid,
      .credentials-row {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class AboutComponent {
  readonly state = inject(PortfolioStateService);
}
