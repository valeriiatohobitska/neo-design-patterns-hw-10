import { AbstractCommand } from "./AbstractCommand";
import { TaskList } from "../models/TaskList";

export class CompleteTaskCommand extends AbstractCommand {
  private previous?: boolean;

  constructor(private taskList: TaskList, private taskId: string, private completed: boolean) {
    super();
  }

  execute(): void {
    const task = this.taskList.completeTask(this.taskId, this.completed);
    if (task) this.previous = !this.completed;
  }

  undo(): void {
    if (this.previous !== undefined) {
      this.taskList.completeTask(this.taskId, this.previous);
    }
  }
}
