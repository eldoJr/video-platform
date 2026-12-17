import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LayoutService } from '../../core/layout/layout.service';
import { Brand } from '../../shared/ui/brand/brand';
import { Icon, IconName } from '../../shared/ui/icon/icon';

interface NavItem {
  label: string;
  path: string;
  icon: IconName;
  /** Shown in the collapsed icon rail. */
  rail?: boolean;
}

interface NavGroup {
  heading?: string;
  items: NavItem[];
}

const GROUPS: NavGroup[] = [
  {
    items: [
      { label: 'Home', path: '/', icon: 'home', rail: true },
      { label: 'Trending', path: '/trending', icon: 'trending', rail: true },
      { label: 'Subscriptions', path: '/subscriptions', icon: 'subscriptions', rail: true },
    ],
  },
  {
    heading: 'You',
    items: [
      { label: 'Library', path: '/library', icon: 'library', rail: true },
      { label: 'History', path: '/history', icon: 'history' },
      { label: 'Watch later', path: '/watch-later', icon: 'clock' },
      { label: 'Liked videos', path: '/liked', icon: 'thumbs-up' },
    ],
  },
];

const SECONDARY: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: 'settings' },
  { label: 'Help', path: '/help', icon: 'help' },
];

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, Icon, Brand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  private readonly injector = inject(Injector);
  protected readonly layout = inject(LayoutService);

  private readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  private wasOpen = false;

  protected readonly secondary = SECONDARY;

  /** The icon rail only lists the most important destinations. */
  protected readonly groups = computed<NavGroup[]>(() => {
    if (this.layout.sidebarMode() !== 'rail') return GROUPS;
    return [{ items: GROUPS.flatMap((group) => group.items).filter((item) => item.rail) }];
  });

  constructor() {
    // Drawer focus management: move focus in on open, back to the menu button on close.
    effect(() => {
      const open = this.layout.drawerOpen();
      afterNextRender(
        () => {
          if (open) {
            this.closeButton()?.nativeElement.focus();
          } else if (this.wasOpen) {
            document.getElementById('menu-button')?.focus();
          }
          this.wasOpen = open;
        },
        { injector: this.injector },
      );
    });
  }

  protected onNavigate(): void {
    this.layout.closeDrawer();
  }
}
