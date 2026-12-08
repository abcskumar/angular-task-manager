import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, catchError, of } from 'rxjs';

export interface Task {
  id: number;
  name: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private apiUrl = 'https://dummyjson.com/todos';

  private taskSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.taskSubject.asObservable();

  constructor(private http: HttpClient) {}

  getTasks(): Observable<Task[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.todos.map((item: any) => ({
        id: item.id,
        name: item.todo,
        completed: item.completed
      }))),
      catchError(error => {
        console.log('Error loading tasks:', error);
        return of([]);
      })
    );
  }

  loadTasks() {
    this.getTasks().subscribe(tasks => {
      this.taskSubject.next(tasks);
    });
  }

  addTask(taskName: string) {
    this.http.post<any>(`${this.apiUrl}/add`, {
      todo: taskName,
      completed: false,
      userId: 1
    }).subscribe(response => {
      const newTask: Task = {
        id: response.id,
        name: response.todo,
        completed: response.completed
      };

      this.taskSubject.next([...this.taskSubject.value, newTask]);
    });
  }

  deleteTask(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      const updatedTasks = this.taskSubject.value.filter(
        task => task.id !== id
      );

      this.taskSubject.next(updatedTasks);
    });
  }

}