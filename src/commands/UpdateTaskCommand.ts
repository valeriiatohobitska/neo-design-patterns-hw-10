import { AbstractCommand } from "./AbstractCommand";
import { Task } from "../models/Task";
import { TaskList } from "../models/TaskList";

export class UpdateTaskCommand extends AbstractCommand {
  private readonly taskList: TaskList;
  private readonly taskId: string;
  private readonly updatedFields: Partial<Task>;
  private backupTask: Task | null = null;

  constructor(taskList: TaskList, taskId: string, updatedFields: Partial<Task>) {
    super();
    this.taskList = taskList;
    this.taskId = taskId;
    this.updatedFields = updatedFields;
  }

  execute(): void {
    const originalTask = this.taskList.getById(this.taskId);
    if (!originalTask) throw new Error("Task not found");

    // Копія для undo
    this.backupTask = { ...originalTask };
    this.taskList.update(this.taskId, this.updatedFields);
  }

  undo(): void {
    if (!this.backupTask) throw new Error("Nothing to undo");
    this.taskList.update(this.taskId, this.backupTask);
  }

  redo(): void {
    this.taskList.update(this.taskId, this.updatedFields);
  }
}
