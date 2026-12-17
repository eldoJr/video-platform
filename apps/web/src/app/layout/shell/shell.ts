import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LayoutService } from '../../core/layout/layout.service';
import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Header, Sidebar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
  host: { '(document:keydown.escape)': 'onEscape()' },
})
export class Shell {
  protected readonly layout = inject(LayoutService);

  protected focusMain(event: Event, main: HTMLElement): void {
    // A plain #main link would resolve against <base href="/"> and reload the page.
    event.preventDefault();
    main.focus();
  }

  protected onEscape(): void {
    if (this.layout.drawerOpen()) this.layout.closeDrawer();
  }
}
