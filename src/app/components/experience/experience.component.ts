import { Component, computed, inject } from '@angular/core';
import { SECONDARY_EDUCATION, TIMELINE } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-header">
          <span class="kicker">{{ state.copy().experience.kicker }}</span>
          <h2 class="section-title">{{ state.copy().experience.title }}</h2>
          <p class="section-subtitle">{{ state.copy().experience.subtitle }}</p>
        </div>

        <div class="timeline-columns">
          <div>
            <h3 class="col-heading mono">{{ state.copy().experience.workLabel }}</h3>
            <div class="timeline-list">
              @for (item of workEntries(); track item.id) {
                <article class="card timeline-card">
                  <div class="tl-top">
                    <span class="tag tag-accent">{{ item.period }}</span>
                    <span class="mono tl-loc">{{ item.location }}</span>
                  </div>
                  <h4 class="tl-title">{{ item.title[state.lang()] }}</h4>
                  <p class="tl-org">{{ item.organization }}</p>
                  <ul class="tl-bullets">
                    @for (bullet of item.bullets[state.lang()]; track $index) {
                      <li>{{ bullet }}</li>
                    }
                  </ul>
                  <div class="tl-tags">
                    @for (tag of item.tags; track tag) {
                      <span class="tag">{{ tag }}</span>
                    }
                  </div>
                </article>
              }
            </div>
          </div>

          <div>
            <h3 class="col-heading mono">{{ state.copy().experience.eduLabel }}</h3>
            <div class="timeline-list">
              @for (item of eduEntries(); track item.id) {
                <article class="card timeline-card">
                  <div class="tl-top">
                    <span class="tag tag-gold">{{ item.period }}</span>
                    <span class="mono tl-loc">{{ item.location }}</span>
                  </div>
                  <h4 class="tl-title">{{ item.title[state.lang()] }}</h4>
                  <p class="tl-org">{{ item.organization }}</p>
                  <ul class="tl-bullets">
                    @for (bullet of item.bullets[state.lang()]; track $index) {
                      <li>{{ bullet }}</li>
                    }
                  </ul>
                  <div class="tl-tags">
                    @for (tag of item.tags; track tag) {
                      <span class="tag">{{ tag }}</span>
                    }
                  </div>
                </article>
              }

              <div class="secondary-edu">
                <span class="mono sec-period">{{ secondaryEdu.period }}</span>
                <span class="sec-text">
                  <strong>{{ secondaryEdu.title[state.lang()] }}</strong> — {{ secondaryEdu.organization }} ({{ secondaryEdu.location }})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .timeline-columns {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 1.75rem;
      align-items: start;
    }
    .col-heading {
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text-muted);
      margin: 0 0 1rem;
    }
    .timeline-list {
      display: flex;
      flex-direction: column;
      gap: 1.1rem;
    }
    .timeline-card {
      padding: 1.65rem;
    }
    .tl-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }
    .tl-loc {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .tl-title {
      font-size: 1.14rem;
      margin: 0 0 0.2rem;
    }
    .tl-org {
      margin: 0 0 0.9rem;
      font-weight: 600;
      color: var(--accent);
      font-size: 0.94rem;
    }
    .tl-bullets {
      margin: 0 0 1.1rem;
      padding-left: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      color: var(--text-secondary);
      font-size: 0.91rem;
    }
    .tl-tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .secondary-edu {
      padding: 0.85rem 1.1rem;
      border-radius: 10px;
      border: 1px dashed var(--border);
      background: var(--bg-elevated);
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.65rem;
      font-size: 0.85rem;
      color: var(--text-muted);
    }
    .sec-period {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .sec-text strong {
      color: var(--text-secondary);
      font-weight: 600;
    }
    @media (max-width: 900px) {
      .timeline-columns {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ExperienceComponent {
  readonly state = inject(PortfolioStateService);
  readonly secondaryEdu = SECONDARY_EDUCATION;
  readonly workEntries = computed(() => TIMELINE.filter((t) => t.type === 'work'));
  readonly eduEntries = computed(() => TIMELINE.filter((t) => t.type === 'education'));
}
