import { Component, computed, inject, signal } from '@angular/core';
import { Task } from '../../models/task';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';
import { TaskService } from '../../services/task';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasklist',
  imports: [DatePipe, TitleCasePipe, PriorityLabelPipe, RouterLink],
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css'
})
export class Tasklist {
  
   private taskService = inject(TaskService);

  loading = signal(false)
  error = signal('');

  tasklist = signal<Task[]>([]);

  // Number of completed tasks
  completedTaskCount = computed(() => {
    return this.tasklist()?.filter(task => task.completed).length;
  });

    constructor() {
    this.loadTasks();
  }

  loadTasks() {

    this.loading.set(true);

    this.error.set('');

    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasklist.set(tasks);
        this.loading.set(false);
      },

      error: (error) => {
        console.error(error);

        this.error.set('Failed to load tasks. Please try again.');

        this.loading.set(false);
      }
    });
  }

  // Toggle completion
  toggleTask(taskId: number) {
    this.tasklist.update(tasks =>
      tasks.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }
}