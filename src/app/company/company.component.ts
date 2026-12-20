import { Component } from '@angular/core';

export interface ExperienceGroup {
  title: string;
  icon: string;
  points: string[];
}

@Component({
  selector: 'app-company',
  templateUrl: './company.component.html',
  styleUrls: ['./company.component.scss']
})
export class CompanyComponent {
  readonly role = 'Software Engineer – Backend (Team Lead)';
  readonly company = 'Awarious Technology Solutions';
  readonly period = 'August 2021 – July 2026';
  readonly duration = '5 Years';

  readonly coreTags = [
    'C# / .NET Core 3.1 – .NET 8',
    'ASP.NET Core Web API',
    'Microservices & CQRS',
    'SQL Server & MongoDB',
    'Redis',
    'Azure & Docker',
    'SignalR'
  ];

  readonly groups: ExperienceGroup[] = [
    {
      title: 'Backend Architecture & Enterprise SaaS',
      icon: 'architecture',
      points: [
        'Designed and developed scalable RESTful APIs for core HRMS & Payroll SaaS modules: Payroll, Leave Management, Attendance Tracking, Timesheet, Workitem-Flow, Approval Workflow, Performance, and Multi-Tenant Management.',
        'Architected services following CQRS (Command Query Responsibility Segregation), Clean Architecture, and Domain-Driven Design (DDD) principles.',
        'Implemented microservices communication using event-driven and command-based messaging patterns, including Saga orchestration and compensation logic for distributed data consistency.'
      ]
    },
    {
      title: 'Team Leadership & Engineering Quality',
      icon: 'groups',
      points: [
        'Led a development team of 7+ engineers, guiding technical design, code reviews, sprint planning, and delivery across 50+ enterprise clients.',
        'Established unit testing practices for Command and Query Handlers to enforce high code quality and long-term maintainability.',
        'Collaborated with product, QA, frontend, and DevOps teams using asynchronous programming patterns (async/await) to maximize throughput.'
      ]
    },
    {
      title: 'Performance, Database & Production Operations',
      icon: 'speed',
      points: [
        'Improved API response times (~30% faster) and reduced database load (~40%) through profiling, query optimization, indexing, and Redis distributed caching.',
        'Owned production deployments, CI/CD release pipelines, and third-party API integrations including email, mobile alerts, and real-time SignalR notifications.',
        'Led production troubleshooting and root cause analysis (100+ RCA issues resolved) to maintain high availability for enterprise clients.'
      ]
    }
  ];
}
