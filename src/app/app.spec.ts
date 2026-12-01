import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { App } from './app';
import { UserChip } from './profile/presentation/components/user-chip/user-chip';
import { Layout } from './shared/presentation/components/layout/layout';

@Component({ template: '' })
class EmptyRouteComponent {}

const SESSION_KEY = 'parkshare.iam.session';

describe('App', () => {
  beforeEach(async () => {
    const payload = btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 }));
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        token: `header.${payload}.signature`,
        id: 1,
        username: 'daniela.rios',
        roles: ['ROLE_DRIVER', 'ROLE_OWNER'],
      }),
    );
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([
          {
            path: 'driver',
            children: [{ path: 'search', component: EmptyRouteComponent }],
          },
          {
            path: 'owner',
            children: [
              { path: 'dashboard', component: EmptyRouteComponent },
              { path: 'parking-spaces', component: EmptyRouteComponent },
            ],
          },
        ]),
        provideTranslateService({ lang: 'es', fallbackLang: 'en' }),
      ],
    }).compileComponents();
  });

  afterEach(() => localStorage.removeItem(SESSION_KEY));

  it('should render the shared layout with the signed-in user', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance).toBeTruthy();
    expect(compiled.querySelector('.brand-logo')?.textContent).toContain('P');
    expect(compiled.querySelector('app-user-chip')?.textContent).toContain('daniela.rios');
    expect(compiled.querySelector('.avatar')?.textContent).toContain('DR');
  });

  it('should expose the owner navigation and signed-in user on owner routes', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    fixture.detectChanges();
    await router.navigateByUrl('/owner/parking-spaces');
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/owner/parking-spaces');

    const layout = fixture.debugElement.query(By.directive(Layout))
      .componentInstance as unknown as {
      currentRole: () => string;
      navOptions: () => Array<{ route: string }>;
    };
    const userChip = fixture.debugElement.query(By.directive(UserChip))
      .componentInstance as unknown as { displayName: () => string };

    expect(layout.currentRole()).toBe('owner');
    expect(layout.navOptions().map((option) => option.route)).toEqual([
      '/owner/dashboard',
      '/owner/requests',
      '/owner/parking-spaces',
      '/owner/earnings',
      '/owner/incidents',
      '/owner/emergency',
    ]);
    expect(userChip.displayName()).toBe('daniela.rios');
  });
});

