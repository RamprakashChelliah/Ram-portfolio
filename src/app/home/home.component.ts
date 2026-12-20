import { Component, HostListener } from '@angular/core';
import { DownloadFileService } from '../service/download-file.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  private readonly resumePath = 'assets/CV/Ramprakash_C_Senior_DotNet_Developer_CV.pdf';
  spotlightX = 50;
  spotlightY = 30;
  readonly currentYear = new Date().getFullYear();
  shouldOpenContact: boolean = false;

  readonly coreStack = [
    'C# / .NET 8',
    'ASP.NET Core Web API',
    'Microservices & CQRS',
    'SQL Server & MongoDB',
    'Redis',
    'Azure & Docker'
  ];

  constructor(private downloadService: DownloadFileService) {}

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

   onClickDownloadCV(){
    this.shouldOpenContact = true;
  }

  downloadResume(): void {
    this.downloadService.downloadFile(this.resumePath).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = 'Ramprakash_C_Senior_DotNet_Developer_CV.pdf';
        anchor.click();
        window.URL.revokeObjectURL(url);
      },
      error: () => {
        window.open(this.resumePath, '_blank', 'noopener');
      }
    });
  }

  onCloseContactForm(){
    this.shouldOpenContact = false;
  }

  onCloseContactFormWithDownloadCV(eventData: any){
    this.onCloseContactForm();

    if(eventData.isRequestSubmitted){
      this.downloadResume();
    }
  }
}
