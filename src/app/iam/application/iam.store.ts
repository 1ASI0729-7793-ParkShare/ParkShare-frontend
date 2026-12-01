import { HttpErrorResponse } from '@angular/common/http';
import { Location } from '@angular/common';
import { computed, inject, Injector, Service, signal } from '@angular/core';
import { IamRole } from '../domain/model/iam-roles';
import { SignInCommand } from '../domain/model/sign-in.command';
import { SignUpCommand } from '../domain/model/sign-up.command';
import { IamService } from '../infrastructure/iam.service';

const SESSION_KEY = 'parkshare.iam.session';
const SIGN_UP_ROLES_KEY = 'parkshare.iam.signup-roles';

interface Session {
  token: string;
  id: number;
  username: string;
  roles: IamRole[];
  profileId: number | null;
}

/** Returns true when the JWT `exp` claim is in the past (or the token is unreadable). */
function isExpired(token: string): boolean {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const { exp } = JSON.parse(atob(payload)) as { exp?: number };
    return typeof exp === 'number' && exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw) as Session;
    if (!session.token || isExpired(session.token)) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

/** Role picked at sign-up, kept per username as fallback for backends that do not return roles. */
function rememberSignUpRole(username: string, role: IamRole): void {
  try {
    const map = JSON.parse(localStorage.getItem(SIGN_UP_ROLES_KEY) ?? '{}') as Record<string, IamRole>;
    map[username] = role;
    localStorage.setItem(SIGN_UP_ROLES_KEY, JSON.stringify(map));
  } catch {
    // Storage unavailable: nothing to remember.
  }
}

function recallSignUpRole(username: string): IamRole[] {
  try {
    const map = JSON.parse(localStorage.getItem(SIGN_UP_ROLES_KEY) ?? '{}') as Record<string, IamRole>;
    return map[username] ? [map[username]] : [];
  } catch {
    return [];
  }
}

function saveSession(session: Session | null): void {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Storage unavailable: the session just lives in memory.
  }
}

/** Holds IAM application state and orchestrates the authentication flows. */
@Service()
export class IamStore {
  private readonly injector = inject(Injector);
  private readonly location = inject(Location);

  private readonly sessionSignal = signal<Session | null>(loadSession());
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorKeySignal = signal<string | null>(null);

  readonly isSignedIn = computed(() => this.sessionSignal() !== null);
  readonly currentToken = computed(() => this.sessionSignal()?.token ?? null);
  readonly currentUsername = computed(() => this.sessionSignal()?.username ?? null);
  readonly currentUserId = computed(() => this.sessionSignal()?.id ?? null);
  readonly currentRoles = computed(() => this.sessionSignal()?.roles ?? []);
  /** Profile (driver/owner data) linked to the account, or null for legacy sessions. */
  readonly currentProfileId = computed(() => this.sessionSignal()?.profileId ?? null);
  /** Profile id acting as the parking-space owner. 0 matches nothing (never another account's data). */
  readonly currentOwnerId = computed(() => this.currentProfileId() ?? 0);
  /** Profile id acting as the driver. 0 matches nothing (never another account's data). */
  readonly currentDriverId = computed(() => this.currentProfileId() ?? 0);
  readonly loading = this.loadingSignal.asReadonly();
  /** Translation key of the last authentication error, or null. */
  readonly errorKey = this.errorKeySignal.asReadonly();

  /**
   * True when the account has the role (or is ADMIN). Accounts whose roles are unknown
   * (older backend without roles in the sign-in response) count as drivers, the default type.
   */
  hasRole(role: IamRole): boolean {
    const roles = this.currentRoles();
    if (roles.length === 0) return role === 'ROLE_DRIVER';
    return roles.includes(role) || roles.includes('ROLE_ADMIN');
  }

  /** Landing page that matches the account's role. */
  homeUrl(): string {
    const roles = this.currentRoles();
    const ownerOnly = roles.includes('ROLE_OWNER') && !roles.includes('ROLE_DRIVER');
    return ownerOnly ? '/owner/dashboard' : '/driver/search';
  }

  clearError(): void {
    this.errorKeySignal.set(null);
  }

  signIn(command: SignInCommand, returnUrl?: string | null): void {
    this.loadingSignal.set(true);
    this.errorKeySignal.set(null);
    this.api.signIn(command).subscribe({
      next: (resource) => {
        const session: Session = {
          token: resource.token,
          id: resource.id,
          username: resource.username,
          roles: resource.roles.length
            ? (resource.roles as IamRole[])
            : recallSignUpRole(resource.username),
          profileId: resource.profileId,
        };
        saveSession(session);
        this.sessionSignal.set(session);
        this.loadingSignal.set(false);
        const safeReturnUrl =
          returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : null;
        this.reloadAt(safeReturnUrl ?? this.homeUrl());
      },
      error: (error: unknown) => {
        this.loadingSignal.set(false);
        this.errorKeySignal.set(this.signInErrorKey(error));
      },
    });
  }

  /** Registers the account and signs in right away with the same credentials. */
  signUp(command: SignUpCommand): void {
    this.loadingSignal.set(true);
    this.errorKeySignal.set(null);
    this.api.signUp(command).subscribe({
      next: () => {
        this.loadingSignal.set(false);
        rememberSignUpRole(
          command.username,
          command.role === 'OWNER' ? 'ROLE_OWNER' : 'ROLE_DRIVER',
        );
        this.signIn(new SignInCommand({ username: command.username, password: command.password }));
      },
      error: (error: unknown) => {
        this.loadingSignal.set(false);
        this.errorKeySignal.set(this.signUpErrorKey(error));
      },
    });
  }

  signOut(): void {
    saveSession(null);
    this.sessionSignal.set(null);
    this.errorKeySignal.set(null);
    this.reloadAt('/iam/sign-in');
  }

  private get api(): IamService {
    return this.injector.get(IamService);
  }

  /**
   * Full page load on sign-in/sign-out so every store starts clean for the new account
   * (no data of the previous user stays in memory).
   */
  private reloadAt(url: string): void {
    window.location.assign(this.location.prepareExternalUrl(url));
  }

  private signInErrorKey(error: unknown): string {
    const status = error instanceof HttpErrorResponse ? error.status : -1;
    if (status === 0) return 'iam.errors.network';
    if (status === 400 || status === 401 || status === 403 || status === 404) {
      return 'iam.errors.invalidCredentials';
    }
    return 'iam.errors.generic';
  }

  private signUpErrorKey(error: unknown): string {
    const status = error instanceof HttpErrorResponse ? error.status : -1;
    if (status === 0) return 'iam.errors.network';
    if (status === 409) return 'iam.errors.usernameTaken';
    if (status === 400) return 'iam.errors.invalidData';
    return 'iam.errors.generic';
  }
}
