export class Task {
  constructor(id, label, isCompleted = false) {
    this.id = id;
    this.label = label;
    this.isCompleted = isCompleted;
  }
}
