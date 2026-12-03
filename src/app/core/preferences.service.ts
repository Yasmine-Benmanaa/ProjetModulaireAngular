import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'fr' | 'en';
export type AppTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class PreferencesService {
  private readonly languageSubject = new BehaviorSubject<AppLanguage>('fr');
  private readonly themeSubject = new BehaviorSubject<AppTheme>('light');

  readonly language$ = this.languageSubject.asObservable();
  readonly theme$ = this.themeSubject.asObservable();

  constructor(
    @Inject(PLATFORM_ID) private readonly platformId: object,
    @Inject(DOCUMENT) private readonly document: Document
  ) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const language = localStorage.getItem('app-language');
        const theme = localStorage.getItem('app-theme');
        if (language === 'fr' || language === 'en') {
          this.languageSubject.next(language);
        }
        if (theme === 'light' || theme === 'dark') {
          this.themeSubject.next(theme);
        }
      } catch (error) {
        console.warn('Could not load saved display preferences.', error);
      }
    }

    this.document.documentElement.lang = this.languageSubject.value;
  }

  get language(): AppLanguage {
    return this.languageSubject.value;
  }

  get theme(): AppTheme {
    return this.themeSubject.value;
  }

  toggleLanguage(): void {
    const language = this.language === 'fr' ? 'en' : 'fr';
    this.languageSubject.next(language);
    this.document.documentElement.lang = language;
    this.savePreference('app-language', language);
  }

  toggleTheme(): void {
    const theme = this.theme === 'light' ? 'dark' : 'light';
    this.themeSubject.next(theme);
    this.savePreference('app-theme', theme);
  }

  private savePreference(key: string, value: string): void {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(key, value);
      } catch (error) {
        console.warn(`Could not save display preference "${key}".`, error);
      }
    }
  }
}
