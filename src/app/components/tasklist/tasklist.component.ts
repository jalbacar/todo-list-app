import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TaskItemComponent } from '../task-item/task-item.component';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-tasklist',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskItemComponent],
  template: `
    <div class="tasklist-container">
      <header class="header">
        <h1>Lista de Tareas</h1>
        <p class="subtitle">Organiza tus tareas diarias</p>
      </header>

      <div class="add-task-form">
        <input
          type="text"
          [(ngModel)]="newTaskTitle"
          (keyup.enter)="addTask()"
          placeholder="Añadir nueva tarea..."
          class="task-input"
          maxlength="200"
        />
        <button
          (click)="addTask()"
          [disabled]="!newTaskTitle.trim()"
          class="add-btn"
        >
          Añadir
        </button>
      </div>

      <div class="task-stats" *ngIf="tasks().length > 0">
        <div class="stat">
          <span class="stat-number">{{ totalTasks() }}</span>
          <span class="stat-label">Total</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ completedTasks() }}</span>
          <span class="stat-label">Completadas</span>
        </div>
        <div class="stat">
          <span class="stat-number">{{ pendingTasks() }}</span>
          <span class="stat-label">Pendientes</span>
        </div>
      </div>

      <div class="filter-buttons" *ngIf="tasks().length > 0">
        <button
          (click)="setFilter('all')"
          [class.active]="currentFilter() === 'all'"
          class="filter-btn"
        >
          Todas
        </button>
        <button
          (click)="setFilter('pending')"
          [class.active]="currentFilter() === 'pending'"
          class="filter-btn"
        >
          Pendientes
        </button>
        <button
          (click)="setFilter('completed')"
          [class.active]="currentFilter() === 'completed'"
          class="filter-btn"
        >
          Completadas
        </button>
      </div>

      <div class="tasks-container">
        <div *ngIf="filteredTasks().length === 0 && tasks().length === 0" class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>No hay tareas</h3>
          <p>Añade tu primera tarea para comenzar</p>
        </div>

        <div *ngIf="filteredTasks().length === 0 && tasks().length > 0" class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>No hay tareas {{ getFilterLabel() }}</h3>
          <p>Cambia el filtro para ver otras tareas</p>
        </div>

        <div class="tasks-list">
          <app-task-item
            *ngFor="let task of filteredTasks(); trackBy: trackByTaskId"
            [task]="task"
            (toggleComplete)="toggleTaskCompletion($event)"
            (deleteTask)="deleteTask($event)"
          ></app-task-item>
        </div>
      </div>

      <div class="actions" *ngIf="completedTasks() > 0">
        <button
          (click)="clearCompleted()"
          class="clear-btn"
        >
          Limpiar completadas ({{ completedTasks() }})
        </button>
      </div>
    </div>
  `,
  styles: [`
    .tasklist-container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
    }

    .header h1 {
      color: #2c3e50;
      margin: 0 0 8px 0;
      font-size: 2.5rem;
      font-weight: 300;
    }

    .subtitle {
      color: #7f8c8d;
      margin: 0;
      font-size: 1.1rem;
    }

    .add-task-form {
      display: flex;
      gap: 12px;
      margin-bottom: 30px;
    }

    .task-input {
      flex: 1;
      padding: 12px 16px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 16px;
      transition: border-color 0.2s ease;
    }

    .task-input:focus {
      outline: none;
      border-color: #3498db;
    }

    .add-btn {
      padding: 12px 24px;
      background: #3498db;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      cursor: pointer;
      transition: background-color 0.2s ease;
      white-space: nowrap;
    }

    .add-btn:hover:not(:disabled) {
      background: #2980b9;
    }

    .add-btn:disabled {
      background: #bdc3c7;
      cursor: not-allowed;
    }

    .task-stats {
      display: flex;
      justify-content: space-around;
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .stat {
      text-align: center;
    }

    .stat-number {
      display: block;
      font-size: 2rem;
      font-weight: bold;
      color: #3498db;
    }

    .stat-label {
      font-size: 0.9rem;
      color: #7f8c8d;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .filter-buttons {
      display: flex;
      gap: 8px;
      margin-bottom: 20px;
      justify-content: center;
    }

    .filter-btn {
      padding: 8px 16px;
      border: 2px solid #e0e0e0;
      background: white;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-size: 14px;
    }

    .filter-btn:hover {
      border-color: #3498db;
    }

    .filter-btn.active {
      background: #3498db;
      color: white;
      border-color: #3498db;
    }

    .tasks-container {
      min-height: 200px;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #7f8c8d;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 16px;
    }

    .empty-state h3 {
      margin: 0 0 8px 0;
      color: #95a5a6;
    }

    .empty-state p {
      margin: 0;
      font-size: 0.9rem;
    }

    .tasks-list {
      margin-bottom: 20px;
    }

    .actions {
      text-align: center;
    }

    .clear-btn {
      padding: 10px 20px;
      background: #e74c3c;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      transition: background-color 0.2s ease;
    }

    .clear-btn:hover {
      background: #c0392b;
    }
  `]
})
export class TasklistComponent {
  newTaskTitle = '';
  currentFilter = signal<'all' | 'pending' | 'completed'>('all');

  constructor(private taskService: TaskService) {}

  // Get tasks from service
  tasks = this.taskService.tasks;

  // Computed values using Angular 17 signals
  totalTasks = computed(() => this.tasks().length);
  completedTasks = computed(() => this.tasks().filter(task => task.completed).length);
  pendingTasks = computed(() => this.tasks().filter(task => !task.completed).length);

  filteredTasks = computed(() => {
    const filter = this.currentFilter();
    const allTasks = this.tasks();

    switch (filter) {
      case 'pending':
        return allTasks.filter(task => !task.completed);
      case 'completed':
        return allTasks.filter(task => task.completed);
      default:
        return allTasks;
    }
  });

  addTask(): void {
    const title = this.newTaskTitle.trim();
    if (title) {
      this.taskService.addTask(title);
      this.newTaskTitle = '';
    }
  }

  toggleTaskCompletion(taskId: number): void {
    this.taskService.toggleTaskCompletion(taskId);
  }

  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId);
  }

  setFilter(filter: 'all' | 'pending' | 'completed'): void {
    this.currentFilter.set(filter);
  }

  clearCompleted(): void {
    this.taskService.clearCompletedTasks();
  }

  getFilterLabel(): string {
    switch (this.currentFilter()) {
      case 'pending':
        return 'pendientes';
      case 'completed':
        return 'completadas';
      default:
        return '';
    }
  }

  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }
}
