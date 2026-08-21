import {
  Component,
  effect,
  inject,
  input,
  signal
} from '@angular/core';

import { Task } from '../../models/task';
import { TaskService } from '../../services/task';


@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {

  // Gets :id from /tasks/:id
  id = input<string>();

  private taskService = inject(TaskService);

  // Stores the task returned by the API
  task = signal<Task | null>(null);

  // Loading state
  loading = signal(false);

  // Error state
  error = signal('');

  constructor() {

    effect(() => {

      const taskId = Number(this.id());

      if (!taskId) {
        return;
      }

      this.loading.set(true);
      this.error.set('');

      this.taskService.getTask(taskId).subscribe({

        next: (task) => {
          this.task.set(task);
          this.loading.set(false);
        },

        error: (error) => {
          console.error(error);

          this.error.set('Unable to load task.');
          this.loading.set(false);
        }

      });

    });

  }
}