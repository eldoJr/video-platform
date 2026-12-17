import { Injectable, computed, signal } from '@angular/core';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

/** Session state. Wired to the API once the auth module exists. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<User | null>(null);
  readonly isSignedIn = computed(() => this.user() !== null);

  signOut(): void {
    this.user.set(null);
  }
}
