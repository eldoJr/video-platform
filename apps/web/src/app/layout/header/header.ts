import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { LayoutService } from '../../core/layout/layout.service';
import { Brand } from '../../shared/ui/brand/brand';
import { Icon } from '../../shared/ui/icon/icon';
import { SearchBar } from '../search-bar/search-bar';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon, Brand, SearchBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly layout = inject(LayoutService);
  protected readonly auth = inject(AuthService);

  protected readonly initials = computed(() => {
    const name = this.auth.user()?.name ?? '';
    return name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  });

  protected signOut(menu: HTMLElement): void {
    menu.hidePopover();
    this.auth.signOut();
  }
}
