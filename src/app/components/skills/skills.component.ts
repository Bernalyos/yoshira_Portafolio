import { Component, inject } from '@angular/core';
import { SKILL_GROUPS } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  template: `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-header">
          <span class="kicker">{{ state.copy().skills.kicker }}</span>
          <h2 class="section-title">{{ state.copy().skills.title }}</h2>
          <p class="section-subtitle">{{ state.copy().skills.subtitle }}</p>
        </div>

        <div class="skills-grid">
          @for (group of groups; track group.id) {
            <article class="card skill-card">
              <h3 class="skill-group-title">{{ group.label[state.lang()] }}</h3>
              <p class="skill-group-desc">{{ group.description[state.lang()] }}</p>
              <div class="skill-chips">
                @for (item of group.items; track item.name) {
                  <span class="skill-chip" [class.highlighted]="item.highlight">
                    {{ item.name }}
                  </span>
                }
              </div>
            </article>
          }
        </div>

        <div class="meta-strip">
          <div class="card meta-box">
            <span class="mono meta-title">{{ state.copy().skills.softTitle }}</span>
            <div class="meta-items">
              @for (soft of state.copy().skills.softSkills; track soft) {
                <span class="tag">{{ soft }}</span>
              }
            </div>
          </div>

          <div class="card meta-box">
            <span class="mono meta-title">{{ state.copy().skills.languagesTitle }}</span>
            <div class="lang-row">
              @for (lang of state.copy().skills.languages; track lang.name) {
                <div class="lang-item">
                  <strong>{{ lang.name }}</strong>
                  <span class="mono lang-level">{{ lang.level }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.35rem;
    }
    .skill-card {
      padding: 1.65rem;
    }
    .skill-group-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.18rem;
      margin: 0 0 0.4rem;
    }
    .skill-group-desc {
      margin: 0 0 1.2rem;
      color: var(--text-muted);
      font-size: 0.9rem;
    }
    .skill-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .skill-chip {
      padding: 0.42rem 0.85rem;
      border-radius: 10px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.78rem;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      color: var(--text-secondary);
    }
    .skill-chip.highlighted {
      background: var(--accent-soft);
      border-color: var(--border-strong);
      color: var(--text);
      font-weight: 600;
    }
    .meta-strip {
      margin-top: 1.35rem;
      display: grid;
      grid-template-columns: 1.4fr 0.6fr;
      gap: 1.35rem;
    }
    .meta-box {
      padding: 1.4rem 1.65rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .meta-title {
      font-size: 0.76rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
    }
    .meta-items {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .lang-row {
      display: flex;
      gap: 1.5rem;
      flex-wrap: wrap;
    }
    .lang-item {
      display: flex;
      flex-direction: column;
    }
    .lang-level {
      font-size: 0.78rem;
      color: var(--text-muted);
    }
    @media (max-width: 900px) {
      .skills-grid,
      .meta-strip {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class SkillsComponent {
  readonly state = inject(PortfolioStateService);
  readonly groups = SKILL_GROUPS;
}
