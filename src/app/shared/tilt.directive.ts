import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appTilt]'
})
export class TiltDirective implements OnInit {
  @Input() maxTilt = 4;
  private prefersReducedMotion = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.el.nativeElement.classList.add('tilt-card');
    this.prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.prefersReducedMotion || window.innerWidth < 768) {
      return;
    }

    const rect = this.el.nativeElement.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const percentX = x / rect.width;
    const percentY = y / rect.height;

    const rotateY = (percentX - 0.5) * this.maxTilt * 2;
    const rotateX = (0.5 - percentY) * this.maxTilt * 2;

    this.el.nativeElement.style.setProperty('--card-mx', `${Math.round(percentX * 100)}%`);
    this.el.nativeElement.style.setProperty('--card-my', `${Math.round(percentY * 100)}%`);
    this.el.nativeElement.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.transform = '';
  }
}
