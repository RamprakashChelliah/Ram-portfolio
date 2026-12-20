import { Component } from '@angular/core';

export interface ArchitectureTopic {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  summary: string;
  flowSteps: { label: string; detail: string }[];
  practices: string[];
}

export interface ImpactMetric {
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

@Component({
  selector: 'app-engineering',
  templateUrl: './engineering.component.html',
  styleUrls: ['./engineering.component.scss']
})
export class EngineeringComponent {
  activeTopicId = 'microservices';

  readonly topics: ArchitectureTopic[] = [
    {
      id: 'microservices',
      title: 'Microservices & Saga Orchestration',
      shortTitle: 'Microservices',
      icon: 'hub',
      summary:
        'Decoupled service boundaries communicating via event-driven and command-based messaging patterns, maintaining distributed consistency through Saga orchestration and compensation logic.',
      flowSteps: [
        { label: 'API Gateway', detail: 'Auth & routing' },
        { label: 'Command Bus', detail: 'Async dispatch' },
        { label: 'Saga Orchestrator', detail: 'State & compensation' },
        { label: 'Domain Services', detail: 'Payroll / Leave / Auth' }
      ],
      practices: [
        'Event-driven & command-based inter-service communication',
        'Saga orchestration with automated compensation on step failure',
        'Independent deployment & isolated tenant data boundaries'
      ]
    },
    {
      id: 'cqrs',
      title: 'CQRS & Clean Architecture',
      shortTitle: 'CQRS & DDD',
      icon: 'account_tree',
      summary:
        'Strict separation of state-mutating Commands and read-optimized Queries, paired with Domain-Driven Design (DDD) and unit-tested handlers.',
      flowSteps: [
        { label: 'Controller', detail: 'Thin HTTP layer' },
        { label: 'Mediator', detail: 'Pipeline behaviors' },
        { label: 'Command / Query', detail: 'Isolated handlers' },
        { label: 'Domain & Store', detail: 'Write DB / Read projection' }
      ],
      practices: [
        'Dedicated Command & Query Handlers for complex payroll & approval rules',
        'Unit-tested handlers ensuring high reliability across edge cases',
        'SOLID principles & Dependency Inversion across application layers'
      ]
    },
    {
      id: 'lifecycle',
      title: 'API Request Lifecycle & Redis Caching',
      shortTitle: 'API & Caching',
      icon: 'cached',
      summary:
        'High-throughput ASP.NET Core Web API pipeline combining structured middleware, RBAC enforcement, Redis distributed caching, and SignalR real-time alerts.',
      flowSteps: [
        { label: 'Middleware', detail: 'Logging & exceptions' },
        { label: 'RBAC Guard', detail: 'Tenant & role check' },
        { label: 'Redis Cache', detail: 'Sub-ms master data' },
        { label: 'SignalR Hub', detail: 'Live notifications' }
      ],
      practices: [
        'Cache-aside strategy for global settings, permissions, and tenant configs',
        'Centralized exception handling returning consistent problem details',
        'Asynchronous I/O (async/await) maximizing concurrent request throughput'
      ]
    },
    {
      id: 'database',
      title: 'Database Optimization & Background Jobs',
      shortTitle: 'DB & Jobs',
      icon: 'storage',
      summary:
        'Relational and NoSQL tuning across SQL Server and MongoDB alongside resilient background workers for scheduled payroll, accruals, and auto-checkout.',
      flowSteps: [
        { label: 'Query Profiling', detail: 'Execution plans' },
        { label: 'Index Tuning', detail: 'Composite & covering' },
        { label: 'EF Core / Driver', detail: 'No-tracking & batching' },
        { label: 'Background Worker', detail: 'Accruals & pay runs' }
      ],
      practices: [
        'Reduced database load (~40%) via indexing and query refactoring',
        'Background job processing for shift auto-checkout & leave accruals',
        'Polyglot persistence: SQL Server for transactions, MongoDB for flexible docs'
      ]
    },
    {
      id: 'reliability',
      title: 'Idempotency & Production Debugging (RCA)',
      shortTitle: 'Idempotency & RCA',
      icon: 'bug_report',
      summary:
        'Production-first engineering discipline ensuring safe retries on critical financial/payroll operations and rapid root cause resolution.',
      flowSteps: [
        { label: 'Idempotency Key', detail: 'Duplicate guard' },
        { label: 'Structured Logs', detail: 'Correlation IDs' },
        { label: 'Profiling', detail: 'Memory & CPU trace' },
        { label: 'RCA & Fix', detail: '100+ issues resolved' }
      ],
      practices: [
        'Idempotent command handling to prevent duplicate payroll or approval writes',
        '100+ production root cause analysis (RCA) issues investigated and resolved',
        'Code refactoring and defensive validation for zero-downtime releases'
      ]
    }
  ];

  readonly metrics: ImpactMetric[] = [
    {
      prefix: '~',
      value: 30,
      suffix: '%',
      label: 'Faster APIs',
      context: 'Through async refactoring, query tuning & Redis caching'
    },
    {
      prefix: '~',
      value: 40,
      suffix: '%',
      label: 'Database Load Reduction',
      context: 'Via SQL Server & MongoDB indexing and read optimization'
    },
    {
      prefix: '~',
      value: 60,
      suffix: '%',
      label: 'Less Manual Payroll Effort',
      context: 'Automated pay runs, statutory rules & F&F settlements'
    },
    {
      prefix: '~',
      value: 50,
      suffix: '%',
      label: 'Faster Approval Turnaround',
      context: 'Multi-level routing, deadline escalation & SignalR alerts'
    },
    {
      prefix: '~',
      value: 35,
      suffix: '%',
      label: 'Attendance Accuracy Gain',
      context: 'Geo-fencing validation, grace rules & shift auto-checkout'
    },
    {
      prefix: '',
      value: 100,
      suffix: '+',
      label: 'RCA Issues Handled',
      context: 'Production debugging, profiling & root cause resolution'
    }
  ];

  get activeTopic(): ArchitectureTopic {
    return this.topics.find((t) => t.id === this.activeTopicId) || this.topics[0];
  }

  selectTopic(id: string): void {
    this.activeTopicId = id;
  }
}
