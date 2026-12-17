import { DOCUMENT } from '@angular/common';
import { Injectable, computed, effect, inject, signal } from '@angular/core';

const DESKTOP_QUERY = '(min-width: 1024px)';
const WIDE_SEARCH_QUERY = '(min-width: 640px)';
const STORAGE_KEY = 'vp.sidebar.expanded';

export type SidebarMode = 'full' | 'rail' | 'drawer';

/** Responsive layout state shared by the header, sidebar and search bar. */
@Injectable({ providedIn: 'root' })
export class LayoutService {
  private readonly document = inject(DOCUMENT);
  private readonly view = this.document.defaultView!;
  private readonly desktopQuery = this.view.matchMedia(DESKTOP_QUERY);
  private readonly wideSearchQuery = this.view.matchMedia(WIDE_SEARCH_QUERY);

  /** True when the sidebar sits beside the content instead of over it. */
  readonly isDesktop = signal(this.desktopQuery.matches);
  /** Desktop preference: full sidebar or icon rail. Persisted. */
  readonly sidebarExpanded = signal(this.readExpanded());
  /** Mobile/tablet drawer state. */
  readonly drawerOpen = signal(false);
  /** Mobile full-width search state. */
  readonly searchOpen = signal(false);

  readonly sidebarMode = computed<SidebarMode>(() => {
    if (!this.isDesktop()) return 'drawer';
    return this.sidebarExpanded() ? 'full' : 'rail';
  });

  /** Value for aria-expanded on the menu button. */
  readonly menuExpanded = computed(() =>
    this.isDesktop() ? this.sidebarExpanded() : this.drawerOpen(),
  );

  constructor() {
    this.desktopQuery.addEventListener('change', (event) => {
      this.isDesktop.set(event.matches);
      if (event.matches) this.drawerOpen.set(false);
    });

    this.wideSearchQuery.addEventListener('change', (event) => {
      if (event.matches) this.searchOpen.set(false);
    });

    // Lock page scroll while the drawer covers the content.
    effect(() => {
      this.document.documentElement.style.overflow = this.drawerOpen() ? 'hidden' : '';
    });
  }

  toggleSidebar(): void {
    if (this.isDesktop()) {
      const next = !this.sidebarExpanded();
      this.sidebarExpanded.set(next);
      this.writeExpanded(next);
    } else {
      this.drawerOpen.update((open) => !open);
    }
  }

  closeDrawer(): void {
    this.drawerOpen.set(false);
  }

  openSearch(): void {
    this.searchOpen.set(true);
  }

  closeSearch(): void {
    this.searchOpen.set(false);
  }

  private readExpanded(): boolean {
    try {
      return this.view.localStorage.getItem(STORAGE_KEY) !== 'false';
    } catch {
      return true;
    }
  }

  private writeExpanded(value: boolean): void {
    try {
      this.view.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Storage can be unavailable (private mode); the preference just won't persist.
    }
  }
}
