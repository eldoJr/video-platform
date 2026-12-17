import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LayoutService } from '../../core/layout/layout.service';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-search-bar',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
  host: { '(document:keydown)': 'onDocumentKeydown($event)' },
})
export class SearchBar {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  protected readonly layout = inject(LayoutService);

  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');
  protected readonly query = signal(this.currentQuery());

  constructor() {
    // Keep the field in sync with the URL, so results pages show what was searched.
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => this.query.set(this.currentQuery()));

    // On small screens the field is revealed on demand; focus it once visible.
    effect(() => {
      if (!this.layout.searchOpen()) return;
      afterNextRender(() => this.input().nativeElement.focus(), { injector: this.injector });
    });
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected submit(event: Event): void {
    event.preventDefault();
    const q = this.query().trim();
    const field = this.input().nativeElement;
    if (!q) {
      field.focus();
      return;
    }
    this.router.navigate(['/results'], { queryParams: { q } });
    this.layout.closeSearch();
    field.blur();
  }

  protected clear(): void {
    this.query.set('');
    this.input().nativeElement.focus();
  }

  protected onEscape(event: Event): void {
    if (this.query()) {
      event.stopPropagation();
      this.clear();
    } else {
      this.input().nativeElement.blur();
      this.layout.closeSearch();
    }
  }

  /** "/" focuses search from anywhere, as long as the user is not typing. */
  protected onDocumentKeydown(event: KeyboardEvent): void {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable]')) return;

    event.preventDefault();
    const field = this.input().nativeElement;
    if (field.offsetParent === null) {
      this.layout.openSearch(); // hidden on small screens: reveal first, effect focuses
    } else {
      field.focus();
    }
  }

  private currentQuery(): string {
    return this.router.parseUrl(this.router.url).queryParams['q'] ?? '';
  }
}
