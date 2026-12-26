import { Component, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DownloadFileService } from '../service/download-file.service';
import { PortfolioTheme, ThemeService } from '../service/theme.service';

export interface NavItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-navigation-bar',
  templateUrl: './navigation-bar.component.html',
  styleUrls: ['./navigation-bar.component.scss']
})
export class NavigationBarComponent implements OnInit, OnDestroy {
  @Input() activeSection = 'home';
  @Input() isStandalonePage = false;

  isScrolled = false;
  scrollProgress = 0;
  mobileMenuOpen = false;
  currentTheme: PortfolioTheme = 'dark';
  private observer?: IntersectionObserver;
  shouldOpenContact = false;

  readonly navItems: NavItem[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'contact', label: 'Contact' }
  ];

  constructor(
    private router: Router,
    private downloadService: DownloadFileService,
    private themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.themeService.theme$.subscribe((theme) => {
      this.currentTheme = theme;
    });
    this.onWindowScroll();
    if (!this.isStandalonePage) {
      this.setupSectionObserver();
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const scrollY = window.scrollY;
    this.isScrolled = scrollY > 24;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = docHeight > 0 ? Math.min(100, Math.round((scrollY / docHeight) * 100)) : 0;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.mobileMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  scrollToSection(sectionId: string, event?: Event): void {
    if (event) {
      event.preventDefault();
    }
    this.mobileMenuOpen = false;

    if (this.isStandalonePage) {
      this.router.navigate(['/home']).then(() => {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      });
      return;
    }

    this.activeSection = sectionId;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onClickDownloadCV() {
    this.shouldOpenContact = true;
  }

  downloadResume(): void {
    this.downloadService.downloadFile('assets/CV/Ramprakash_C_Senior_DotNet_Developer_CV.pdf').subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'Ramprakash_C_Senior_DotNet_Developer_CV.pdf';
        anchor.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        window.open('assets/CV/Ramprakash_C_Senior_DotNet_Developer_CV.pdf', '_blank', 'noopener');
      }
    });
  }

  onCloseContactForm() {
    this.shouldOpenContact = false;
  }

  onCloseContactFormWithDownloadCV(eventData: any) {
    this.onCloseContactForm();

    if (eventData.isRequestSubmitted) {
      this.downloadResume();
    }
  }

  private setupSectionObserver(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    setTimeout(() => {
      const sections = this.navItems
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      if (sections.length === 0) {
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            this.activeSection = visible[0].target.id;
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5]
        }
      );

      sections.forEach((sec) => this.observer?.observe(sec));
    }, 150);
  }
}
