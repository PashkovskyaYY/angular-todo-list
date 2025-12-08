import { inject, Injectable } from '@angular/core'
import { Task } from '../interfaces/task.interface'
import { LocalStorageService } from '../../ui-kit/services/local-storage.service'

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private localStorageService = inject(LocalStorageService)

  private isEmptyTaskList(): boolean {
    return this.getTasks().length === 0
  }
  private initTaskList(): void {
    this.setTasksItem([])
  }
  private getTasksItem() {
    return this.localStorageService.getItem('tasks')
  }
  private setTasksItem(item: Task[]) {
    return this.localStorageService.setItem('tasks', JSON.stringify(item))
  }

  addTask(task: Task) {
    const tasks = this.getTasks()

    this.setTasksItem([...tasks, task])
  }

  getTask(id: string) {
    return this.getTasks().find(task => task.id === id)
  }

  getTasks(
    field: keyof Task = 'createdAt',
    direction: 'asc' | 'desc' = 'desc'
  ): Task[] {
    const tasks = this.getTasksItem()

    if (!tasks) {
      return []
    }
    const data: Task[] = JSON.parse(tasks)

    return [...data].sort((a, b) => {
      const valueA = a[field]
      const valueB = b[field]
      if (valueA < valueB) return direction === 'asc' ? -1 : 1
      if (valueA > valueB) return direction === 'asc' ? 1 : -1
      return 0
    })
  }

  updateTask(newTask: Task) {
    const tasks = this.getTasks()
    const updatedTasks = tasks.map(currentTask =>
      currentTask.id === newTask.id ? { ...newTask } : currentTask
    )

    this.setTasksItem(updatedTasks)
  }

  deleteTask(id: string) {
    const tasks = this.getTasks().filter(task => task.id !== id)
    this.setTasksItem(tasks)
  }

  deleteAllTasks() {
    this.localStorageService.setItem('tasks', JSON.stringify([]))
  }

  deleteSeveral(tasks: Task[]) {}
}
