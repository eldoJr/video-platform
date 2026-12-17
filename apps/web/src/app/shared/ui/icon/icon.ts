import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const PATHS = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4.2-4.2',
  close: 'M6 6l12 12M18 6 6 18',
  'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  home: 'M4 11 12 4l8 7M6 9.5V20h4v-6h4v6h4V9.5',
  trending: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  subscriptions: 'M6 4h12M4 8h16v12H4ZM10.5 11.5v5l4-2.5Z',
  library: 'M4 5h4v14H4ZM10 5h4v14h-4ZM16.5 6.5 20 19',
  history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7.5V12l3 2',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7.5V12l3 2',
  'thumbs-up':
    'M7 11v9H4v-9h3ZM7 11l4-8c1.5 0 2.5 1 2 3l-.5 3H19a2 2 0 0 1 2 2.3l-1 6A2 2 0 0 1 18 20H7',
  video: 'M3 6h12v12H3ZM15 10l6-3v10l-6-3',
  bell: 'M6 9a6 6 0 1 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7ZM10 20a2 2 0 0 0 4 0',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0',
  settings: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.5M12 17h.01',
  logout: 'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',
} as const;

export type IconName = keyof typeof PATHS;

/** Decorative stroke icon. Always pair it with a text label or an aria-label on the control. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.display]': '"inline-flex"', '[style.flex]': '"none"' },
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
      [attr.width]="size()"
      [attr.height]="size()"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
  protected readonly path = computed(() => PATHS[this.name()]);
}
