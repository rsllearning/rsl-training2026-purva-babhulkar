import { Component, computed, inject, Signal, signal } from '@angular/core';
import { Task } from '../../models/task';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { PriorityLabelPipe } from '../../pipes/priority-label-pipe';
import { TaskService } from '../../services/task';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasklist',
  imports: [DatePipe, TitleCasePipe, RouterLink, PriorityLabelPipe],
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css'
})
export class Tasklist {
  private taskService = inject(TaskService)

  loading = signal(false)
  error = signal('')
  taskList = signal<Task[]>([])

  computedTaskCount = computed(()=> this.taskList().filter(task=> task.completed).length)


  constructor(){
    this.loadComponent()
  }

  loadComponent (){
    this.loading.set(true)
    this.error.set('')

    this.taskService.getTasks().subscribe({
      next: (tasks)=> {
        this.taskList.set(tasks)
        this.loading.set(false)

      },
      error: (err)=>{
        console.error(err)
        this.loading.set(false)
        this.error.set("There is error displaying the list")
      }
    })
  }

  toggleTask(taskId: number){
    this.taskList.update( tasks => 
      tasks.map(task =>
        task.id == taskId
        ? {...task, completed:!task.completed}
        : task
      )
    )    
  }
}