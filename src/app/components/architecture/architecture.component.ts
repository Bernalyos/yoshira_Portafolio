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
                    <div class="layer-examples">
                      @for (ex of layer.examples; track ex) {
                        <span class="mono ex-chip">{{ ex }}</span>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>

            <div class="code-pane">
              <div class="code-header">
                <span class="mono">{{ state.copy().architecture.snippetHeading }}</span>
                <span class="mono code-title">{{ current.codeTitle }}</span>
              </div>
              <pre class="mono code-block"><code>{{ current.codeSnippet }}</code></pre>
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
      padding: 0.72rem 1.2rem;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text-secondary);
      font-weight: 600;
      font-size: 0.9rem;
      transition: all 0.2s ease;
    }
    .arch-tab:hover {
      border-color: var(--border-strong);
      color: var(--text);
    }
    .arch-tab.active {
      background: linear-gradient(135deg, var(--accent), var(--accent-deep));
      border-color: transparent;
      color: #ffffff;
      box-shadow: 0 10px 24px -10px rgba(244, 63, 122, 0.55);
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
      grid-template-columns: 1.15fr 0.85fr;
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
      border-radius: 14px;
      border: 1px solid var(--border);
      background: var(--bg-elevated);
    }
    .layer-box[data-tone='core'] {
      border-left: 3px solid var(--accent);
    }
    .layer-box[data-tone='port'] {
      border-left: 3px solid var(--gold);
    }
    .layer-box[data-tone='adapter'] {
      border-left: 3px solid var(--emerald);
    }
    .layer-head strong {
      font-family: 'Syne', sans-serif;
      font-size: 0.98rem;
    }
    .layer-role {
      margin: 0.3rem 0 0.65rem;
      color: var(--text-secondary);
      font-size: 0.88rem;
    }
    .layer-examples {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
    .ex-chip {
      font-size: 0.72rem;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      background: var(--bg-card-solid);
      border: 1px solid var(--border);
      color: var(--text);
    }
    .code-pane {
      background: var(--bg-code);
      color: #f3eff7;
      border: 1px solid rgba(255, 255, 255, 0.09);
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
    }
    .code-header {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding-bottom: 0.85rem;
      margin-bottom: 0.9rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 0.74rem;
      color: #9e93ad;
    }
    .code-title {
      color: #ff6b9d;
      font-weight: 600;
    }
    .code-block {
      margin: 0;
      font-size: 0.79rem;
      line-height: 1.65;
      color: #ebe6f2;
      overflow-x: auto;
      white-space: pre;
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
