import { Component, inject } from '@angular/core'
import { TasksService } from '../../services/tasks.service'
import { TaskComponent } from '../task/task.component'
import { v4 as uuidv4 } from 'uuid'
import { Task } from '../../interfaces/task.interface'
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms'
import {
  maxLengthValidator,
  minLengthValidator,
} from '../../validators/length.validators'

@Component({
  selector: 'app-main-page',
  imports: [TaskComponent, ReactiveFormsModule],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
  standalone: true,
})
export class MainPageComponent {
  private tasksService = inject(TasksService)
  tasks: Task[] = this.tasksService.getTasks()
  inputField = new FormControl('', [
    Validators.required,
    minLengthValidator(5),
    maxLengthValidator(200),
  ])

  addTask() {
    if (!this.inputField.value) {
      return
    }
    const creationTime = new Date().getTime()
    this.tasksService.addTask({
      id: uuidv4(),
      title: this.inputField.value,
      completed: false,
      createdAt: creationTime,
      updatedAt: creationTime,
    })
    this.tasks = this.tasksService.getTasks()
    this.inputField.reset()
  }

  deleteTask(taskId: string) {
    this.tasksService.deleteTask(taskId)
    this.tasks = this.tasksService.getTasks()
  }

  deleteAll() {
    this.tasksService.deleteAllTasks()
    this.tasks = this.tasksService.getTasks()
  }

  completeTask(taskId: string) {
    const task = this.tasksService.getTask(taskId)
    if (task) {
      this.tasksService.updateTask({
        ...task,
        completed: true,
        updatedAt: new Date().getTime(),
      })
    }
    this.tasks = this.tasksService.getTasks()
  }
}
