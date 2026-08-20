import { Component, computed, signal } from '@angular/core';
import { Task } from '../../models/task';

@Component({
  selector: 'app-tasklist',
  imports: [],
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css',
})
export class Tasklist {
  tasklist: signal<Task[]> = [
    {
    id: 1,
    title: 'Complete Angular Assignment',
    description: 'Finish the TaskFlow Angular assignment and verify all requirements.',
    priority: 'high',
    completed: false,
    dueDate: '2026-08-22'
  },
  {
    id: 2,
    title: 'Review Pull Request',
    description: 'Review the pending pull request and provide feedback.',
    priority: 'medium',
    completed: false,
    dueDate: '2026-08-23'
  },
  {
    id: 3,
    title: 'Update Documentation',
    description: 'Update the project documentation with the latest changes.',
    priority: 'low',
    completed: true,
    dueDate: '2026-08-18'
  },
  {
    id: 4,
    title: 'Fix Login Bug',
    description: 'Investigate and fix the authentication issue in the login flow.',
    priority: 'high',
    completed: false,
    dueDate: '2026-08-21'
  },
  {
    id: 5,
    title: 'Team Meeting',
    description: 'Attend the weekly development team meeting.',
    priority: 'medium',
    completed: false,
    dueDate: '2026-08-24'
  },
  ];
  completedTaskCount = computed(() => {
  return this.tasklist.filter(task => task.completed).length;
});
}
