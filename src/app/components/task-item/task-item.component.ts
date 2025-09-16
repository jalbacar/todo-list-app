import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.interface';

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-item" [class.completed]="task.completed">
      <div class="task-content">
        <input 
          type="checkbox" 
          [checked]="task.completed"
          (change)="onToggleComplete()"
          class="task-checkbox"
        />
        <span class="task-title" [class.completed-text]="task.completed">
          {{ task.title }}
        </span>
      </div>
      <button 
        class="delete-btn" 
        (click)="onDelete()"
        title="Eliminar tarea"
      >
        ✕
      </button>
    </div>
  `,
  styles: [`
    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 16px;
      margin-bottom: 8px;
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease;
    }

    .task-item:hover {
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
      transform: translateY(-1px);
    }

    .task-item.completed {
      opacity: 0.7;
      background-color: #f8f9fa;
    }

    .task-content {
      display: flex;
      align-items: center;
      flex: 1;
    }

    .task-checkbox {
      margin-right: 12px;
      width: 18px;
      height: 18px;
      cursor: pointer;
    }

    .task-title {
      font-size: 16px;
      color: #333;
      word-break: break-word;
    }

    .task-title.completed-text {
      text-decoration: line-through;
      color: #888;
    }

    .delete-btn {
      background: #ff4757;
      color: white;
      border: none;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      cursor: pointer;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease;
    }

    .delete-btn:hover {
      background: #ff3742;
      transform: scale(1.1);
    }

    .delete-btn:active {
      transform: scale(0.95);
    }
  `]
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggleComplete = new EventEmitter<number>();
  @Output() deleteTask = new EventEmitter<number>();

  onToggleComplete(): void {
    this.toggleComplete.emit(this.task.id);
  }

  onDelete(): void {
    this.deleteTask.emit(this.task.id);
  }
}
