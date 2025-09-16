import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.interface';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'angular-tasks';
  private nextId = 1;
  
  // Using Angular 17 signals for reactive state management
  private tasksSignal = signal<Task[]>([]);
  
  // Public readonly signal for components to subscribe to
  public readonly tasks = this.tasksSignal.asReadonly();

  constructor() {
    this.loadTasksFromStorage();
  }

  private loadTasksFromStorage(): void {
    try {
      const storedTasks = localStorage.getItem(this.STORAGE_KEY);
      if (storedTasks) {
        const tasks: Task[] = JSON.parse(storedTasks);
        this.tasksSignal.set(tasks);
        // Set nextId to be higher than the highest existing ID
        this.nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      }
    } catch (error) {
      console.error('Error loading tasks from localStorage:', error);
      this.tasksSignal.set([]);
    }
  }

  private saveTasksToStorage(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasksSignal()));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  addTask(title: string): void {
    if (!title.trim()) {
      return;
    }

    const newTask: Task = {
      id: this.nextId++,
      title: title.trim(),
      completed: false
    };

    const currentTasks = this.tasksSignal();
    this.tasksSignal.set([...currentTasks, newTask]);
    this.saveTasksToStorage();
  }

  deleteTask(id: number): void {
    const currentTasks = this.tasksSignal();
    const updatedTasks = currentTasks.filter(task => task.id !== id);
    this.tasksSignal.set(updatedTasks);
    this.saveTasksToStorage();
  }

  toggleTaskCompletion(id: number): void {
    const currentTasks = this.tasksSignal();
    const updatedTasks = currentTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    this.tasksSignal.set(updatedTasks);
    this.saveTasksToStorage();
  }

  clearCompletedTasks(): void {
    const currentTasks = this.tasksSignal();
    const activeTasks = currentTasks.filter(task => !task.completed);
    this.tasksSignal.set(activeTasks);
    this.saveTasksToStorage();
  }
}
