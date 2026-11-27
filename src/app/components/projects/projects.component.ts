import { Component, computed, inject, signal } from '@angular/core';
import { PROJECTS } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

type ProjectFilter = 'all' | 'microservices' | 'fullstack' | 'practice';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section id="projects" class="section">
      <div class="container">
        <div class="projects-top">
          <div class="section-header" style="margin-bottom: 0;">
            <span class="kicker">{{ state.copy().projects.kicker }}</span>
            <h2 class="section-title">{{ state.copy().projects.title }}</h2>
            <p class="section-subtitle">{{ state.copy().projects.subtitle }}</p>
          </div>

          <div class="filter-bar">
            @for (filter of state.copy().projects.filters; track filter.id) {
              <button
                type="button"
                class="filter-btn"
                [class.active]="selectedFilter() === filter.id"
                (click)="selectedFilter.set(filter.id)"
              >
                {{ filter.label }}
              </button>
            }
          </div>
        </div>

        <div class="projects-grid">
          @for (project of filteredProjects(); track project.id) {
            <article class="card card-interactive project-card">
              <div class="project-meta">
                <span class="tag tag-accent">{{ project.architectureBadge[state.lang()] }}</span>
                @if (project.period) {
                  <span class="mono period">{{ project.period }}</span>
                }
              </div>

              <h3 class="project-title">{{ project.title }}</h3>
              <p class="project-role mono">{{ project.role[state.lang()] }}</p>
              <p class="project-summary">{{ project.summary[state.lang()] }}</p>

              <ul class="project-highlights">
                @for (bullet of project.highlights[state.lang()]; track $index) {
                  <li>{{ bullet }}</li>
                }
              </ul>

              <div class="project-stack">
                @for (tech of project.stack; track tech) {
                  <span class="tag">{{ tech }}</span>
                }
              </div>

              <div class="project-actions">
                @if (project.demoUrl) {
                  <a
                    [href]="project.demoUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-sm"
                  >
                    {{ state.copy().projects.liveDemo }} ↗
                  </a>
                }
                <a
                  [href]="project.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-outline btn-sm"
                >
                  {{ project.repoLabel[state.lang()] }} ↗
                </a>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .projects-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .filter-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.45rem;
    }
    .filter-btn {
      padding: 0.52rem 0.95rem;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg-card);
      color: var(--text-secondary);
      font-size: 0.84rem;
      font-weight: 600;
    }
    .filter-btn.active {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.35rem;
    }
    .project-card {
      padding: 1.65rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }
    .project-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .period {
      font-size: 0.74rem;
      color: var(--text-muted);
    }
    .project-title {
      font-size: 1.24rem;
      margin: 0.15rem 0 0;
      line-height: 1.25;
    }
    .project-role {
      margin: 0;
      font-size: 0.78rem;
      color: var(--gold);
    }
    .project-summary {
      margin: 0;
      font-size: 0.93rem;
      color: var(--text-secondary);
    }
    .project-highlights {
      margin: 0.25rem 0 0;
      padding-left: 1.1rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      color: var(--text-muted);
      font-size: 0.86rem;
    }
    .project-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: auto;
      padding-top: 0.6rem;
    }
    .project-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--border);
    }
    .btn-sm {
      padding: 0.56rem 1.05rem;
      font-size: 0.83rem;
    }
    @media (max-width: 1050px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ProjectsComponent {
  readonly state = inject(PortfolioStateService);
  readonly selectedFilter = signal<ProjectFilter>('all');

  readonly filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    if (filter === 'all') {
      return PROJECTS;
    }
    return PROJECTS.filter((p) => p.category === filter);
  });
}
