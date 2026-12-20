import { Component } from '@angular/core';

export interface SkillItem {
  name: string;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  accent: string;
  description: string;
  items: SkillItem[];
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  activeCategory = 'all';

  readonly categories: SkillCategory[] = [
    {
      id: 'backend',
      title: 'Backend',
      icon: 'dns',
      accent: '#38bdf8',
      description: 'Core server-side runtime, APIs, and ORM frameworks for enterprise workloads.',
      items: [
        { name: 'C#', note: 'Primary language, async/await, LINQ' },
        { name: '.NET Core (3.1 / 6 / 8)', note: 'High-throughput cross-platform services' },
        { name: 'ASP.NET Core Web API', note: 'Middleware, auth, versioning & filters' },
        { name: 'Entity Framework Core', note: 'Code-first, query tuning & migrations' },
        { name: 'RESTful APIs', note: 'Resource design, OpenAPI & contracts' }
      ]
    },
    {
      id: 'database',
      title: 'Database',
      icon: 'storage',
      accent: '#10b981',
      description: 'Relational, document, and in-memory caching data layers.',
      items: [
        { name: 'SQL Server', note: 'Indexing, stored procedures & query plans' },
        { name: 'MongoDB', note: 'Aggregation pipelines & schema design' },
        { name: 'Redis', note: 'Distributed caching & session state' }
      ]
    },
    {
      id: 'architecture',
      title: 'Architecture',
      icon: 'account_tree',
      accent: '#818cf8',
      description: 'Patterns for maintainable, decoupled, and testable enterprise systems.',
      items: [
        { name: 'Microservices', note: 'Event-driven & Saga orchestration' },
        { name: 'CQRS', note: 'Command/Query separation & handlers' },
        { name: 'Clean Architecture', note: 'Domain-centric layered boundaries' },
        { name: 'SOLID Principles', note: 'Maintainable & extensible OOP design' },
        { name: 'Design Patterns', note: 'Repository, Factory, Strategy, Mediator' }
      ]
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps',
      icon: 'cloud_queue',
      accent: '#f59e0b',
      description: 'Containerization, cloud hosting, and automated delivery pipelines.',
      items: [
        { name: 'Microsoft Azure', note: 'Cloud services, hosting & monitoring' },
        { name: 'Docker', note: 'Containerized services & environments' },
        { name: 'CI/CD', note: 'Automated build, test & release flows' },
        { name: 'Azure DevOps', note: 'Pipelines, boards & artifact feeds' },
        { name: 'GitHub Actions', note: 'Workflow automation & checks' }
      ]
    },
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'web',
      accent: '#f472b6',
      description: 'Modern SPA development and responsive UI engineering.',
      items: [
        { name: 'Angular', note: 'Component architecture, RxJS & routing' },
        { name: 'TypeScript', note: 'Strict typing & maintainable UI code' },
        { name: 'JavaScript', note: 'ES6+ browser & DOM APIs' },
        { name: 'HTML & CSS', note: 'Semantic markup, Flexbox & Grid' }
      ]
    },
    {
      id: 'realtime',
      title: 'Real-Time',
      icon: 'bolt',
      accent: '#2dd4bf',
      description: 'Bi-directional event streaming and live client notifications.',
      items: [
        { name: 'SignalR', note: 'Real-time hubs, live updates & alerts' }
      ]
    }
  ];

  get filteredCategories(): SkillCategory[] {
    if (this.activeCategory === 'all') {
      return this.categories;
    }
    return this.categories.filter((c) => c.id === this.activeCategory);
  }

  selectCategory(id: string): void {
    this.activeCategory = id;
  }
}
