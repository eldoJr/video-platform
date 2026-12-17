import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Temporary page for routes that are not built yet. Receives route data and query params as inputs. */
@Component({
  selector: 'app-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h1>{{ q() ? 'Results for "' + q() + '"' : pageTitle() }}</h1>
    <p>This page is not built yet.</p>
  `,
  styles: `
    h1 {
      margin: 0 0 var(--space-2);
      font-size: var(--text-heading-medium);
      line-height: var(--text-heading-medium-lh);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class Placeholder {
  readonly pageTitle = input('', { alias: 'title' });
  readonly q = input<string>();
}
