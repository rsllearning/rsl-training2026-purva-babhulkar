import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Task } from '../models/task';

interface TodoApiResponse {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
} 

@Injectable({
  providedIn: 'root'
})
export class TaskService {

 private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) {}

 getTasks(): Observable<Task[]> {
    return this.http
      .get<TodoApiResponse[]>(this.apiUrl)
      .pipe(
        map(todos =>
          todos.map(todo => ({
            id: todo.id,
            title: todo.title,
            description: todo.title,
            priority: this.getPriority(todo.id),
            completed: todo.completed,
            dueDate: '2026-08-30'
          }))
        )
      );
  }

  getTask(id: number): Observable<Task> {
    return this.http
      .get<TodoApiResponse>(`${this.apiUrl}/${id}`)
      .pipe(
        map(todo => ({
          id: todo.id,
          title: todo.title,
          description: todo.title,
          priority: this.getPriority(todo.id),
          completed: todo.completed,
          dueDate: '2026-08-30'
        }))
      );
  }

   private getPriority(id: number): 'low' | 'medium' | 'high' {
    if (id % 3 === 0) {
      return 'high';
    }

    if (id % 2 === 0) {
      return 'medium';
    }

    return 'low';
  }

}