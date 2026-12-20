import { Directive, ElementRef, Input, OnDestroy, OnInit } from '@angular/core';

@Directive({
  selector: '[appCountUp]'
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input() targetValue = 0;
  @Input() prefix = '';
  @Input() suffix = '';
  @Input() duration = 1200;

  private observer?: IntersectionObserver;
  private rafId?: number;
  private hasAnimated = false;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    const element = this.el.nativeElement;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      element.textContent = `${this.prefix}${this.targetValue}${this.suffix}`;
      return;
    }

    element.textContent = `${this.prefix}0${this.suffix}`;

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.animate();
            this.observer?.unobserve(element);
          }
        });
      },
      { threshold: 0.3 }
    );

    this.observer.observe(element);
  }

  private animate(): void {
    const start = performance.now();
    const element = this.el.nativeElement;

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / this.duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * this.targetValue);
      element.textContent = `${this.prefix}${current}${this.suffix}`;

      if (progress < 1) {
        this.rafId = requestAnimationFrame(step);
      } else {
        element.textContent = `${this.prefix}${this.targetValue}${this.suffix}`;
      }
    };

    this.rafId = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== undefined) {
      cancelAnimationFrame(this.rafId);
    }
  }
}
