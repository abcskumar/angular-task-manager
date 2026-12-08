
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { Api } from '../api';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit {

  taskForm: FormGroup;
  tasks: any[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private api: Api,
    private cdr: ChangeDetectorRef
  ) {
    this.taskForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          this.minTitleLengthValidator
        ]
      ]
    });
  }

  ngOnInit() {
    this.loadTasks();
  }

  // GET tasks from API
  loadTasks() {
    this.loading = true;
    this.errorMessage = '';

    this.api.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;

        console.log('Tasks loaded:', data);

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.log('GET Error:', error);

        this.errorMessage = 'Unable to load tasks.';
        this.loading = false;

        this.cdr.detectChanges();
      },

      complete: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Custom validator: minimum 5 characters
  minTitleLengthValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const title = control.value || '';

    if (title.trim().length < 5) {
      return { minTitleLength: true };
    }

    return null;
  }

  // POST task to API
  submitTask() {
    if (this.taskForm.valid) {

      const task = {
        title: this.taskForm.value.title,
        userId: 1
      };

      this.api.addTask(task).subscribe({
        next: (response) => {
          console.log('POST Response:', response);

          alert('Task submitted successfully!');

          this.taskForm.reset();

          this.cdr.detectChanges();
        },

        error: (error) => {
          console.log('POST Error:', error);

          alert('Error submitting task!');

          this.cdr.detectChanges();
        }
      });
    }
  }
}
