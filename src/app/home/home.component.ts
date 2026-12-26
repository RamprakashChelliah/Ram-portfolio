import { Component, HostListener, OnInit } from '@angular/core';
import { DownloadFileService } from '../service/download-file.service';
import { VisitorService, VisitorStats } from '../service/visitor.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private readonly resumePath = 'assets/CV/Resume.pdf';
  spotlightX = 50;
  spotlightY = 30;
  readonly currentYear = new Date().getFullYear();
  shouldOpenContact = false;

  visitorStats: VisitorStats = { totalVisits: 0, countries: [] };
  showCountryBreakdown = false;

  readonly marqueeItems = [
    '.NET 8',
    'C#',
    'ASP.NET Core Web API',
    'Microservices',
    'CQRS & DDD',
    'SQL Server',
    'MongoDB',
    'Redis',
    'Microsoft Azure',
    'Docker',
    'SignalR',
    'Angular'
  ];

  constructor(
    private downloadService: DownloadFileService,
    private visitorService: VisitorService
  ) {}

  ngOnInit(): void {
    this.visitorService.stats$.subscribe((stats) => {
      this.visitorStats = stats;
    });
    this.visitorService.initVisitorTracking();
  }

  toggleCountryBreakdown(event: Event): void {
    event.stopPropagation();
    this.showCountryBreakdown = !this.showCountryBreakdown;
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.showCountryBreakdown = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.showCountryBreakdown = false;
  }

  getCountryPercent(count: number): number {
    if (!this.visitorStats.totalVisits) {
      return 0;
    }
    return Math.round((count / this.visitorStats.totalVisits) * 100);
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (window.innerWidth < 768) {
      return;
    }
    this.spotlightX = Math.round((event.clientX / window.innerWidth) * 100);
    this.spotlightY = Math.round((event.clientY / window.innerHeight) * 100);
  }

  scrollTo(sectionId: string): void {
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

  // downloadResume(): void {
  //   this.downloadService.downloadFile(this.resumePath).subscribe({
  //     next: (blob) => {
  //       const url = window.URL.createObjectURL(blob);
  //       const anchor = document.createElement('a');
  //       anchor.href = url;
  //       anchor.download = 'Ramprakash_C_Resume.pdf';
  //       anchor.click();
  //       window.URL.revokeObjectURL(url);
  //     },
  //     error: () => {
  //       window.open(this.resumePath, '_blank', 'noopener');
  //     }
  //   });
  // }
}
