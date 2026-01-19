import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TaskFormComponent } from '../task-form/task-form.component';
import { TaskListComponent } from '../task-list/task-list.component';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [
    CommonModule,
    TaskFormComponent,
    TaskListComponent
  ],
  templateUrl: './tasks-page.component.html',
  styleUrls: ['./tasks-page.component.sass'] // 🔥 ESTO FALTABA
})
export class TasksPageComponent {}

