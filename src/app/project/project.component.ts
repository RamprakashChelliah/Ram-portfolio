import { Component } from '@angular/core';
import { Router } from '@angular/router';

export interface ShowcaseProject {
  id: string;
  name: string;
  subtitle: string;
  overview: string;
  businessProblem: string;
  technicalSolution: string;
  contribution: string;
  technicalDecisions: string[];
  results: string[];
  stack: string[];
  modules: { name: string; icon: string; summary: string }[];
  hasModulesRoute?: boolean;
}

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss']
})
export class ProjectComponent {
  expandedProjectId: string | null = 'hrms-saas';

  readonly projects: ShowcaseProject[] = [
    {
      id: 'hrms-saas',
      name: 'Enterprise Multi-Tenant HRMS & Payroll SaaS',
      subtitle: 'Flagship Production Platform • 50+ Enterprise Clients',
      overview:
        'A comprehensive multi-tenant Human Resource Management & Payroll SaaS platform covering the complete employee lifecycle—from onboarding, shift/attendance tracking, and leave accruals to automated payroll runs, statutory compliance, and multi-level approval workflows.',
      businessProblem:
        'Enterprise clients needed a unified, configurable platform to eliminate manual payroll spreadsheets, enforce complex multi-level approval hierarchies, validate field attendance accurately, and isolate tenant configurations at scale.',
      technicalSolution:
        'Architected a modular .NET Core backend using CQRS, Domain-Driven Design, and Microservices patterns with SQL Server & MongoDB persistence, Redis distributed caching, SignalR real-time alerts, and automated background job processing.',
      contribution:
        'Served as Senior Backend Developer & Team Lead (7+ engineers), owning core API design, database schema optimization, Saga orchestration, payroll/approval engines, and production deployments.',
      technicalDecisions: [
        'Adopted CQRS & DDD to cleanly separate high-throughput read dashboards from complex transactional payroll & approval commands.',
        'Implemented Saga orchestration with compensation logic to preserve consistency across distributed microservices.',
        'Introduced Redis distributed caching for global master data, tenant settings, and permission lookups.',
        'Built configurable multi-level approval routing (up to 10 levels) with deadline-based escalation and audit trails.'
      ],
      results: [
        '~30% faster API response times',
        '~40% reduction in database load',
        '~60% reduction in manual payroll effort',
        '~50% faster approval turnaround',
        '~35% improvement in attendance accuracy'
      ],
      stack: [
        'C# / .NET Core 3.1–8',
        'ASP.NET Core Web API',
        'EF Core',
        'SQL Server',
        'MongoDB',
        'Redis',
        'CQRS & Microservices',
        'SignalR',
        'Azure & Docker'
      ],
      modules: [
        { name: 'Payroll Engine', icon: 'payments', summary: 'Earnings, statutory compliance (PF/ESI/TDS), F&F settlements & pay runs.' },
        { name: 'Approval Workflow', icon: 'fact_check', summary: 'Up to 10-level routing, auto-rules, escalations & notifications.' },
        { name: 'Attendance & Geo-Fence', icon: 'schedule', summary: 'Shifts, grace periods, biometric/mobile punch & geo-fence validation.' },
        { name: 'Leave Tracker', icon: 'event_available', summary: 'Accruals, holiday calendars, carry-forward & encashment workflows.' },
        { name: 'Timesheet & Workitems', icon: 'view_kanban', summary: 'Project boards, recurring tasks, timers & automated timesheet sync.' },
        { name: 'Tenant Management', icon: 'domain_add', summary: 'Multi-tenant onboarding, subscription tiers, add-ons & isolation.' },
        { name: 'Employee Master', icon: 'badge', summary: 'Onboarding, reporting hierarchies, bulk import/export & access control.' },
        { name: 'Performance', icon: 'trending_up', summary: 'Evaluation cycles, questionnaires, goals & manager rating workflows.' },
        { name: 'Global Settings', icon: 'tune', summary: 'RBAC privileges, reusable master data & cached org configurations.' }
      ],
      hasModulesRoute: true
    }
  ];

  constructor(private router: Router) {}

  toggleExpand(id: string): void {
    this.expandedProjectId = this.expandedProjectId === id ? null : id;
  }

  openModulesPage(): void {
    this.router.navigate(['/modules'], { queryParams: { projectName: 'HRMS' } });
  }
}
