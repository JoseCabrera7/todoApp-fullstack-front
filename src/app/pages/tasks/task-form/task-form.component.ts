import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../models/task';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.sass'] // ✅ ESTA LÍNEA
})
export class TaskFormComponent {

  // 👇 ESTO VA DENTRO DE LA CLASE
  task: Task = {
  title: '',
  description: '',
  completed: false
};

  constructor(private taskService: TaskService) {}

  saveTask() {
    this.taskService.createTask(this.task).subscribe(() => {
     this.task = {
  title: '',
  description: '',
  completed: false
      };
    });
  }
}
