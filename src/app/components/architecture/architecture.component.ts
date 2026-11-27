import { Component, computed, inject, signal } from '@angular/core';
import { ARCHITECTURE_PATTERNS, ArchitecturePattern } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-architecture',
  standalone: true,
  template: `
    <section id="architecture" class="section">
      <div class="container">
        <div class="section-header">
          <span class="kicker">{{ state.copy().architecture.kicker }}</span>
          <h2 class="section-title">{{ state.copy().architecture.title }}</h2>
          <p class="section-subtitle">{{ state.copy().architecture.subtitle }}</p>
        </div>

        <div class="arch-tabs" role="tablist">
          @for (pattern of patterns; track pattern.id) {
            <button
              type="button"
              role="tab"
              class="arch-tab"
              [class.active]="activeId() === pattern.id"
              [attr.aria-selected]="activeId() === pattern.id"
              (click)="activeId.set(pattern.id)"
            >
              {{ pattern.label[state.lang()] }}
            </button>
          }
        </div>

        @let current = activePattern();
        <div class="card arch-board">
          <div class="arch-summary">
            <div>
              <span class="tag tag-accent">{{ current.tagline[state.lang()] }}</span>
              <p class="arch-desc">{{ current.description[state.lang()] }}</p>
            </div>
            <div class="arch-stack">
              @for (tech of current.stackUsed; track tech) {
                <span class="tag">{{ tech }}</span>
              }
            </div>
          </div>

          <div class="arch-split">
            <div class="layers-pane">
              <h3 class="pane-title mono">{{ state.copy().architecture.layersHeading }}</h3>
              <div class="layers-list">
                @for (layer of current.layers; track $index) {
                  <div class="layer-box" [attr.data-tone]="layer.tone">
                    <div class="layer-head">
                      <strong>{{ layer.name[state.lang()] }}</strong>
                    </div>
                    <p class="layer-role">{{ layer.role[state.lang()] }}</p>
                  </div>
                }
              </div>
            </div>

            <div class="practice-pane">
              <div class="practice-header">
                <span class="mono practice-kicker">{{ state.copy().architecture.practiceHeading }}</span>
                <strong class="practice-title">{{ current.practiceTitle[state.lang()] }}</strong>
              </div>
              <ul class="practice-list">
                @for (point of current.practicePoints[state.lang()]; track $index) {
                  <li>{{ point }}</li>
                }
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .arch-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.65rem;
      margin-bottom: 1.4rem;
    }
    .arch-tab {
      padding: 0.62rem 1.15rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text-secondary);
      font-weight: 600;
      font-size: 0.88rem;
      transition: all 0.2s ease;
    }
    .arch-tab:hover {
      border-color: var(--accent);
      color: var(--text);
    }
    .arch-tab.active {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    .arch-board {
      padding: 2rem;
    }
    .arch-summary {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--border);
      margin-bottom: 1.75rem;
    }
    .arch-desc {
      margin: 0.85rem 0 0;
      color: var(--text-secondary);
      max-width: 72ch;
    }
    .arch-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .arch-split {
      display: grid;
      grid-template-columns: 1.1fr 0.9fr;
      gap: 1.5rem;
      align-items: stretch;
    }
    .pane-title {
      font-size: 0.76rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
      margin: 0 0 0.9rem;
    }
    .layers-list {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .layer-box {
      padding: 1rem 1.15rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
    }
    .layer-box[data-tone='core'] {
      border-left: 3px solid var(--accent);
    }
    .layer-box[data-tone='port'] {
      border-left: 3px solid var(--text-muted);
    }
    .layer-box[data-tone='adapter'] {
      border-left: 3px solid var(--gold);
    }
    .layer-head strong {
      font-size: 0.96rem;
    }
    .layer-role {
      margin: 0.3rem 0 0;
      color: var(--text-secondary);
      font-size: 0.88rem;
    }
    .practice-pane {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.4rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .practice-header {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      padding-bottom: 0.85rem;
      border-bottom: 1px solid var(--border);
    }
    .practice-kicker {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--accent);
      font-weight: 600;
    }
    .practice-title {
      font-size: 1.02rem;
      color: var(--text);
    }
    .practice-list {
      margin: 0;
      padding-left: 1.15rem;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
      color: var(--text-secondary);
      font-size: 0.9rem;
    }
    @media (max-width: 900px) {
      .arch-board {
        padding: 1.35rem;
      }
      .arch-split {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ArchitectureComponent {
  readonly state = inject(PortfolioStateService);
  readonly patterns = ARCHITECTURE_PATTERNS;
  readonly activeId = signal<ArchitecturePattern['id']>('hexagonal');

  readonly activePattern = computed(
    () => this.patterns.find((p) => p.id === this.activeId()) ?? this.patterns[0]
  );
}
