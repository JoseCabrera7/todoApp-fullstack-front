import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TasksPageComponent } from './pages/tasks/tasks-page/tasks-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TasksPageComponent
  ],
  template: `
    <app-tasks-page></app-tasks-page>
  `
})
export class AppComponent {}
