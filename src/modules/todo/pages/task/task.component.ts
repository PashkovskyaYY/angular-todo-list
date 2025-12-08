import { Component, EventEmitter, Input, Output } from '@angular/core'

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss',
})
export class TaskComponent {
  @Input() taskId!: string
  @Input() taskTitle!: string
  @Output() deleted = new EventEmitter<string>()
  @Output() completed = new EventEmitter<string>()

  onDeleteTask() {
    this.deleted.emit(this.taskId)
  }

  onCompleteTask() {
    this.completed.emit(this.taskId)
  }
}
