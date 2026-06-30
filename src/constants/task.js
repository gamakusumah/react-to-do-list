export const TaskStatus = Object.freeze({
  ALL: 0,
  ACTIVE: 1,
  DONE: 2,
});

export const availableTaskStatuses = [
  { label: 'All', value: TaskStatus.ALL },
  { label: 'Active', value: TaskStatus.ACTIVE },
  { label: 'Done', value: TaskStatus.DONE },
];
