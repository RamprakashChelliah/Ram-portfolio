import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type PortfolioTheme = 'dark' | 'light';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'ram-portfolio-theme';
  private readonly themeSubject = new BehaviorSubject<PortfolioTheme>('dark');
  readonly theme$ = this.themeSubject.asObservable();

  constructor() {
    this.initTheme();
  }

  get currentTheme(): PortfolioTheme {
    return this.themeSubject.value;
  }

  private initTheme(): void {
    let initial: PortfolioTheme = 'dark';
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(this.storageKey) as PortfolioTheme | null;
      if (saved === 'light' || saved === 'dark') {
        initial = saved;
      }
    }
    this.applyTheme(initial);
  }

  toggleTheme(): void {
    const next: PortfolioTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
  }

  applyTheme(theme: PortfolioTheme): void {
    this.themeSubject.next(theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem(this.storageKey, theme);
    }
  }
}
