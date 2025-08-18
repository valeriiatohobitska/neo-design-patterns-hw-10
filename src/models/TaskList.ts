import { Task } from "./Task";

export class TaskList {
  private tasks: Task[] = [];

  addTask(task: Task): void {
    this.tasks.push(task);
  }

  removeTask(taskId: string): Task | undefined {
    const index = this.tasks.findIndex(t => t.id === taskId);
    if (index === -1) return undefined;
    const [removed] = this.tasks.splice(index, 1);
    return removed;
  }

  update(taskId: string, updates: Partial<Task>): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task) throw new Error("Task not found");

    if (updates.title !== undefined) task.title = updates.title;
    if (updates.completed !== undefined) task.completed = updates.completed;
    if (updates.priority !== undefined) task.priority = updates.priority;
  }

  completeTask(taskId: string, completed: boolean): Task | undefined {
    const task = this.tasks.find(t => t.id === taskId);
    if (!task) return undefined;
    const previous = { ...task };
    task.completed = completed;
    return previous;
  }

  getById(taskId: string): Task | undefined {
    return this.tasks.find(t => t.id === taskId);
  }

  getTasks(): Task[] {
    return this.tasks;
  }
}
