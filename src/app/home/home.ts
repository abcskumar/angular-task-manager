import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../task';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  newTask: string = '';
  filter: string = 'All';
  tasks: Task[] = [];

  constructor(public taskService: TaskService) {}

  ngOnInit() {
    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
    });

    this.taskService.loadTasks();
  }

  addTask() {
    if (this.newTask.trim() === '') {
      alert('Please enter a task!');
      return;
    }

    this.taskService.addTask(this.newTask.trim());
    this.newTask = '';
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id);
  }

  completeTask(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
  }

  get filteredTasks() {
    if (this.filter === 'Pending') {
      return this.tasks.filter(task => !task.completed);
    }

    if (this.filter === 'Completed') {
      return this.tasks.filter(task => task.completed);
    }

    return this.tasks;
  }
}