import { Component } from '@angular/core';

export interface AboutHighlight {
  value: string;
  label: string;
  detail: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  readonly highlights: AboutHighlight[] = [
    {
      value: '5+ Years',
      label: 'Software Engineering',
      detail: 'Enterprise .NET Core & C# backend systems',
      icon: 'terminal'
    },
    {
      value: '50+ Clients',
      label: 'Enterprise SaaS',
      detail: 'Multi-tenant HRMS & Payroll production deployments',
      icon: 'domain'
    },
    {
      value: '7+ Engineers',
      label: 'Team Leadership',
      detail: 'Architecture reviews, mentoring & sprint delivery',
      icon: 'groups'
    },
    {
      value: 'Production',
      label: 'Engineering & RCA',
      detail: 'Deployment, profiling & 100+ RCA resolutions',
      icon: 'verified_user'
    }
  ];

  readonly pillars: { title: string; description: string }[] = [
    {
      title: 'Backend Architecture & APIs',
      description: 'Designing resilient ASP.NET Core Web APIs, Microservices, and CQRS-based domain boundaries that scale cleanly across multi-tenant workloads.'
    },
    {
      title: 'Team Leadership & Delivery',
      description: 'Leading a team of 7+ developers through code reviews, technical design, sprint execution, and cross-functional collaboration.'
    },
    {
      title: 'Performance & Production Excellence',
      description: 'Profiling bottlenecks, optimizing SQL Server & MongoDB queries, and owning production deployments and root cause analysis.'
    }
  ];
}
