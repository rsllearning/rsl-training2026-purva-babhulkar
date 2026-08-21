import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Tasklist } from './components/tasklist/tasklist';
import { TaskDetail } from './components/task-detail/task-detail';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'tasks',
    component: Tasklist
  },
  {
    path: 'tasks/:id',
    component: TaskDetail
  },
  {
    path: '**',
    redirectTo: ''
  }
];