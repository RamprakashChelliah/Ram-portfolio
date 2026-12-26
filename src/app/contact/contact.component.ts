import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DownloadFileService } from '../service/download-file.service';
import { EmailService } from '../service/emailService';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  readonly emailId = 'ramprakashc069@gmail.com';
  readonly linkedInUrl = 'https://www.linkedin.com/in/ramprakash-c-905300189';
  readonly githubUrl = 'https://github.com/RamprakashChelliah';

  contactForm!: FormGroup;
  isSubmitting = false;
  shouldOpenContact = false;
  submitStatus: 'idle' | 'success' | 'error' = 'idle';
  copiedEmail = false;

  constructor(
    private emailService: EmailService,
    private downloadService: DownloadFileService
  ) { }

  ngOnInit(): void {
    this.formInitialize();
  }

  formInitialize(): void {
    this.isSubmitting = false;
    this.contactForm = new FormGroup({
      fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      message: new FormControl('', [
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(500)
      ])
    });
  }

  copyEmail(): void {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.emailId).then(() => {
        this.copiedEmail = true;
        setTimeout(() => (this.copiedEmail = false), 2200);
      });
    }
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

  onSubmit(): void {
    if (this.contactForm.invalid || this.isSubmitting) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitStatus = 'idle';

    const { fullName, email, message } = this.contactForm.value;

    this.emailService.sendMail(
      'Portfolio Contact Request',
      fullName,
      email,
      message
    ).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.submitStatus = 'success';

        // Reset existing controls instead of recreating FormGroup
        this.contactForm.reset();
        this.contactForm.markAsPristine();
        this.contactForm.markAsUntouched();
      },
      error: () => {
        this.isSubmitting = false;
        this.submitStatus = 'error';
      }
    });
  }
}
