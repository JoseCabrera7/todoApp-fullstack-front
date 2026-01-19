import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../models/task';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.sass'] // 🔥 FALTABA
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];

  showDescriptionId: string | null = null;
  editTaskId: string | null = null;
  editDescription: string = '';


  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => {
      this.tasks = data;
    });
  }

  toggle(task: Task) {
    this.taskService.updateTask(task._id!, {
      ...task,
      completed: !task.completed
    }).subscribe(() => this.loadTasks());
  }

  delete(id: string) {
    this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
  }
  toggleDescription(task: Task) {
  this.showDescriptionId =
    this.showDescriptionId === task._id ? null : task._id!;
}

startEdit(task: Task) {
  this.editTaskId = task._id!;
  this.editDescription = task.description || '';
}

cancelEdit() {
  this.editTaskId = null;
  this.editDescription = '';
}

saveEdit(task: Task) {
  this.taskService.updateTask(task._id!, {
    ...task,
    description: this.editDescription
  }).subscribe(() => {
    this.editTaskId = null;
    this.loadTasks();
  });
}

}
