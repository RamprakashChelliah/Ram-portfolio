import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, of, switchMap, tap } from 'rxjs';

export interface CountryVisit {
  country: string;
  code: string;
  count: number;
}

export interface VisitorStats {
  totalVisits: number;
  countries: CountryVisit[];
}

@Injectable({
  providedIn: 'root'
})
export class VisitorService {
  private readonly apiBase = 'https://portfolio-server-nhmv.onrender.com/visitors';
  private readonly sessionKey = 'ram-portfolio-visited';
  private readonly localKey = 'ram-portfolio-visitor-stats';

  private readonly statsSubject = new BehaviorSubject<VisitorStats>({
    totalVisits: 0,
    countries: []
  });
  readonly stats$ = this.statsSubject.asObservable();

  constructor(private http: HttpClient) {}

  initVisitorTracking(): void {
    const alreadyTracked =
      typeof window !== 'undefined' && sessionStorage.getItem(this.sessionKey) === '1';

    if (alreadyTracked) {
      this.http
        .get<VisitorStats>(this.apiBase)
        .pipe(catchError(() => of(this.readLocalStats())))
        .subscribe((stats) => this.statsSubject.next(stats));
      return;
    }

    this.detectCountry()
      .pipe(
        switchMap((geo) =>
          this.http.post<VisitorStats>(`${this.apiBase}/track`, geo).pipe(
            catchError(() => of(this.incrementLocalStats(geo)))
          )
        ),
        tap(() => {
          if (typeof window !== 'undefined') {
            sessionStorage.setItem(this.sessionKey, '1');
          }
        })
      )
      .subscribe((stats) => this.statsSubject.next(stats));
  }

  private detectCountry() {
    return this.http.get<{ country_name?: string; country_code?: string }>('https://ipapi.co/json/').pipe(
      switchMap((res) =>
        of({
          country: res.country_name || this.guessCountryFromTimezone().country,
          code: res.country_code || this.guessCountryFromTimezone().code
        })
      ),
      catchError(() => of(this.guessCountryFromTimezone()))
    );
  }

  private guessCountryFromTimezone(): { country: string; code: string } {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz.includes('Dubai') || tz.includes('Abu_Dhabi')) {
        return { country: 'United Arab Emirates', code: 'AE' };
      }
      if (tz.includes('Kolkata') || tz.includes('Calcutta')) {
        return { country: 'India', code: 'IN' };
      }
      if (tz.includes('London')) {
        return { country: 'United Kingdom', code: 'GB' };
      }
      if (tz.includes('America/')) {
        return { country: 'United States', code: 'US' };
      }
      if (tz.includes('Singapore')) {
        return { country: 'Singapore', code: 'SG' };
      }
      if (tz.includes('Riyadh')) {
        return { country: 'Saudi Arabia', code: 'SA' };
      }
      if (tz.includes('Qatar')) {
        return { country: 'Qatar', code: 'QA' };
      }
      if (tz.includes('/')) {
        const region = tz.split('/')[1].replace(/_/g, ' ');
        return { country: region, code: 'GL' };
      }
    } catch {
      // Ignore timezone errors
    }
    return { country: 'Global', code: 'GL' };
  }

  private readLocalStats(): VisitorStats {
    if (typeof window === 'undefined') {
      return { totalVisits: 0, countries: [] };
    }
    try {
      const raw = localStorage.getItem(this.localKey);
      if (raw) {
        return JSON.parse(raw) as VisitorStats;
      }
    } catch {
      // Ignore storage parse error
    }
    return { totalVisits: 0, countries: [] };
  }

  private incrementLocalStats(geo: { country: string; code: string }): VisitorStats {
    const stats = this.readLocalStats();
    stats.totalVisits += 1;
    const existing = stats.countries.find((c) => c.country === geo.country);
    if (existing) {
      existing.count += 1;
    } else {
      stats.countries.push({ country: geo.country, code: geo.code, count: 1 });
    }
    stats.countries.sort((a, b) => b.count - a.count);

    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(this.localKey, JSON.stringify(stats));
      } catch {
        // Ignore quota errors
      }
    }
    return stats;
  }
}
