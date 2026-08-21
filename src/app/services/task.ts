import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient)
  private apiUrl = "https://jsonplaceholder.typicode.com/todos";


  getTasks(): Observable<Task[]>{
    return this.http.get<Task[]>(this.apiUrl)
    .pipe(
      map(todos => todos.map(todo =>(
      {
      id: todo.id,
      title: todo.title,
      description: todo.title,
      priority: this.getPriority(todo.id),
      completed: todo.completed,
      dueDate: '2026-07-20',
    })
  )))
  }

  getTask(id: Number): Observable<Task>{
    return this.http.get<Task>(`${this.apiUrl}/${id}`)
    .pipe(
      map(todo=>(
      {
      id: todo.id,
      title: todo.title,
      description: todo.title,
      priority: this.getPriority(todo.id),
      completed: todo.completed,
      dueDate: '2026-07-20',
    })))
  }

  getPriority(id: number){
    if ( id %3 ===0){
      return "high"
    }
    else if(id%2 ==0){
      return "medium"
    }
    else{
      return "low"
    }
  }

}