import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brand',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="brand" routerLink="/" aria-label="Video Platform, home">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect width="24" height="24" rx="6" fill="currentColor" />
        <path d="M9.5 7.5v9l7.5-4.5Z" fill="var(--color-background)" />
      </svg>
      <span>Video Platform</span>
    </a>
  `,
  styles: `
    .brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-2);
      height: var(--control-height);
      color: var(--color-primary);
      font-size: var(--text-medium);
      line-height: var(--text-medium-lh);
      font-weight: var(--font-weight-semibold);
      letter-spacing: -0.01em;
      text-decoration: none;
      white-space: nowrap;
    }

    /* Containers can set --brand-label: none to show the mark only. */
    .brand span {
      display: var(--brand-label, inline);
    }
  `,
})
export class Brand {}
