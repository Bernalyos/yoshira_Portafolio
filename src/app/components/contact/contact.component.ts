import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PROFILE } from '../../data/portfolio.data';
import { PortfolioStateService } from '../../services/portfolio-state.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="card contact-shell">
          <div class="contact-left">
            <span class="kicker">{{ state.copy().contact.kicker }}</span>
            <h2 class="section-title">{{ state.copy().contact.title }}</h2>
            <p class="section-subtitle">{{ state.copy().contact.subtitle }}</p>

            <div class="email-box">
              <span class="mono email-val">{{ profile.email }}</span>
              <button type="button" class="btn btn-outline btn-xs" (click)="state.copyEmail()">
                {{ state.copiedEmail() ? state.copy().contact.copiedEmail : state.copy().contact.copyEmail }}
              </button>
            </div>

            <div class="channels">
              <span class="mono channels-label">{{ state.copy().contact.directChannels }}</span>
              <div class="channels-links">
                <a [href]="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" class="channel-pill">
                  LinkedIn ↗
                </a>
                <a [href]="profile.githubUrl" target="_blank" rel="noopener noreferrer" class="channel-pill">
                  GitHub ↗
                </a>
                <a [href]="profile.whatsappHref" target="_blank" rel="noopener noreferrer" class="channel-pill">
                  WhatsApp · {{ profile.phoneDisplay }} ↗
                </a>
              </div>
            </div>
          </div>

          <form class="contact-form" (ngSubmit)="openMailClient()">
            <h3 class="form-title">{{ state.copy().contact.formTitle }}</h3>

            <label class="field">
              <span>{{ state.copy().contact.nameLabel }}</span>
              <input
                type="text"
                name="senderName"
                [(ngModel)]="senderName"
                [placeholder]="state.copy().contact.namePlaceholder"
                required
              />
            </label>

            <label class="field">
              <span>{{ state.copy().contact.companyLabel }}</span>
              <input
                type="text"
                name="company"
                [(ngModel)]="company"
                [placeholder]="state.copy().contact.companyPlaceholder"
              />
            </label>

            <label class="field">
              <span>{{ state.copy().contact.messageLabel }}</span>
              <textarea
                name="message"
                rows="4"
                [(ngModel)]="message"
                [placeholder]="state.copy().contact.messagePlaceholder"
                required
              ></textarea>
            </label>

            <button type="submit" class="btn btn-primary submit-btn">
              {{ state.copy().contact.sendButton }} →
            </button>
            <p class="form-hint">{{ state.copy().contact.formHint }}</p>
          </form>
        </div>
      </div>
    </section>
  `,
  styles: `
    .contact-shell {
      padding: 2.5rem;
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 2.25rem;
      align-items: start;
      border-color: var(--border-strong);
    }
    .email-box {
      margin-top: 1.65rem;
      padding: 0.75rem 0.9rem;
      border-radius: 14px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .email-val {
      font-size: 0.9rem;
      font-weight: 600;
    }
    .btn-xs {
      padding: 0.42rem 0.9rem;
      font-size: 0.8rem;
    }
    .channels {
      margin-top: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
    }
    .channels-label {
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
    }
    .channels-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.55rem;
    }
    .channel-pill {
      padding: 0.5rem 0.9rem;
      border-radius: 999px;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      font-size: 0.85rem;
      font-weight: 600;
    }
    .channel-pill:hover {
      border-color: var(--border-strong);
      color: var(--accent);
    }
    .contact-form {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .form-title {
      font-family: 'Syne', sans-serif;
      font-size: 1.15rem;
      margin: 0;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--text-secondary);
    }
    .field input,
    .field textarea {
      width: 100%;
      padding: 0.72rem 0.9rem;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--bg-card-solid);
      color: var(--text);
      font-family: inherit;
      font-size: 0.92rem;
    }
    .field input:focus,
    .field textarea:focus {
      outline: none;
      border-color: var(--accent);
    }
    .submit-btn {
      width: 100%;
    }
    .form-hint {
      margin: 0;
      font-size: 0.78rem;
      color: var(--text-muted);
      text-align: center;
    }
    @media (max-width: 900px) {
      .contact-shell {
        padding: 1.5rem;
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ContactComponent {
  readonly state = inject(PortfolioStateService);
  readonly profile = PROFILE;

  senderName = signal('');
  company = signal('');
  message = signal('');

  openMailClient(): void {
    const name = this.senderName().trim();
    const org = this.company().trim();
    const bodyText = this.message().trim();
    const subject = encodeURIComponent(
      org ? `Contacto Portafolio — ${name} (${org})` : `Contacto Portafolio — ${name}`
    );
    const body = encodeURIComponent(
      `Hola Yoshira,\n\nSoy ${name}${org ? ` de ${org}` : ''}.\n\n${bodyText}\n`
    );
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    }
  }
}
