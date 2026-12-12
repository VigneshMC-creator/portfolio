import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  readonly themeService = inject(ThemeService);
  analyticsEnabled = false;
  private analyticsLoaded = false;

  constructor() {
    try {
      if (localStorage.getItem('portfolio-analytics-consent') === 'yes') this.enableAnalytics();
    } catch (_) {}
  }

  enableAnalytics(): void {
    this.analyticsEnabled = true;
    try { localStorage.setItem('portfolio-analytics-consent', 'yes'); } catch (_) {}
    const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
    if (this.analyticsLoaded) {
      w.gtag?.('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    this.analyticsLoaded = true;
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    w.gtag('js', new Date());
    w.gtag('config', 'G-KJ9J6FE0NX', { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-KJ9J6FE0NX';
    document.head.appendChild(script);
  }

  disableAnalytics(): void {
    this.analyticsEnabled = false;
    try { localStorage.setItem('portfolio-analytics-consent', 'no'); } catch (_) {}
    if (this.analyticsLoaded) window.location.reload();
  }

  mobileMenuOpen = false;
  readonly currentYear = new Date().getFullYear();

  toggleTheme(): void {
    this.themeService.toggle();
  }

  toggleNavigation(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

}
