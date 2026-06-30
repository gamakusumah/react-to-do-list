import React from 'react';
import { TodoStats } from './components/TodoStats';
import { TodoInput } from './components/TodoInput';
import { SegmentedControl } from '@/components/SegmentedControl';
import { Panel } from '@/components/Panel';
import { TaskItem } from './components/TaskItem';
import { Task } from '@/models/task';
import { TaskStatus, availableTaskStatuses } from '@/constants/task';

export class TodoPage extends React.Component {
  state = {
    inputTask: '',
    selectedStatus: TaskStatus.ALL,
    tasks: [],
  };

  get tasksByStatus() {
    return this.state.tasks.reduce(
      (acc, task) => {
        acc[TaskStatus.ALL] = acc[TaskStatus.ALL].concat([task]);
        acc[TaskStatus.ACTIVE] = !task.isCompleted
          ? acc[TaskStatus.ACTIVE].concat(task)
          : acc[TaskStatus.ACTIVE];
        acc[TaskStatus.DONE] = task.isCompleted
          ? acc[TaskStatus.DONE].concat(task)
          : acc[TaskStatus.DONE];
        return acc;
      },
      { [TaskStatus.ALL]: [], [TaskStatus.ACTIVE]: [], [TaskStatus.DONE]: [] },
    );
  }

  get visibleTasks() {
    return this.tasksByStatus[this.state.selectedStatus];
  }

  get isDisabledAdd() {
    return !this.state.inputTask;
  }

  /**
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event
   */
  handleChangeOnTodoInput = (event) => {
    const value = event.currentTarget.value;
    this.setState({ inputTask: value });
  };

  handleAddNewTaskOnTodoInput = () => {
    const newTask = new Task(crypto.randomUUID(), this.state.inputTask);
    this.setState((prevState) => {
      return {
        tasks: [...prevState.tasks, newTask],
        inputTask: '',
      };
    });
  };

  /**
   *
   * @param {KeyboardEvent} event
   */
  handleKeyDownOnTodoInput = (event) => {
    if (event.code === 'Enter') {
      this.handleAddNewTaskOnTodoInput();
    }
  };

  /**
   * @param {label: string, value: number} segment
   */
  handleSelectStatusOnSegmentedControl = (segment) => {
    this.setState({ selectedStatus: segment.value });
  };

  /**
   *
   * @param {string} taskId
   */
  handleCheckOnTaskItem = (taskId) => {
    this.setState((prevState) => {
      return {
        tasks: prevState.tasks.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              isCompleted: !task.isCompleted,
            };
          }

          return task;
        }),
      };
    });
  };

  /**
   *
   * @param {string} taskId
   * @param {string} newValue
   */
  handleChangeOnTaskItem = (taskId, newValue) => {
    this.setState((prevState) => {
      return {
        tasks: prevState.tasks.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              label: newValue,
            };
          }

          return task;
        }),
      };
    });
  };

  /**
   *
   * @param {string} taskId
   * @param {string} newValue
   *
   */
  handleBlurOnTaskItem = (taskId, newValue) => {
    this.setState((prevState) => {
      return {
        tasks: prevState.tasks.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              label: newValue,
            };
          }

          return task;
        }),
      };
    });
  };

  /**
   *
   * @param {string} taskId
   */
  handleDeleteOnTaskItem = (taskId) => {
    this.setState((prevState) => {
      return {
        tasks: prevState.tasks.filter((task) => task.id !== taskId),
      };
    });
  };

  render() {
    return (
      <main className="bg-bg-primary mx-auto mt-[10vh] w-150 rounded-3xl">
        <h2 className="block p-4.5 text-2xl font-semibold">Todolist</h2>
        <TodoStats
          task={this.tasksByStatus[TaskStatus.ALL].length}
          active={this.tasksByStatus[TaskStatus.ACTIVE].length}
          done={this.tasksByStatus[TaskStatus.DONE].length}
        />
        <TodoInput
          value={this.state.inputTask}
          disabledAdd={this.isDisabledAdd}
          onChange={this.handleChangeOnTodoInput}
          onAdd={this.handleAddNewTaskOnTodoInput}
          onKeyDown={this.handleKeyDownOnTodoInput}
        />
        <div className="px-2 pb-2">
          <Panel
            header={
              <SegmentedControl
                segments={availableTaskStatuses}
                selectedSegment={this.state.selectedStatus}
                onSelectSegment={this.handleSelectStatusOnSegmentedControl}
              />
            }
            body={
              <ul className="flex flex-col gap-2.5">
                {this.visibleTasks.map((task) => {
                  return (
                    <TaskItem
                      key={task.id}
                      checked={task.isCompleted}
                      label={task.label}
                      onCheck={() => this.handleCheckOnTaskItem(task.id)}
                      onBlurInput={(event) =>
                        this.handleBlurOnTaskItem(
                          task.id,
                          event.currentTarget.value,
                        )
                      }
                      onClickDelete={() => this.handleDeleteOnTaskItem(task.id)}
                    />
                  );
                })}
              </ul>
            }
          />
        </div>
      </main>
    );
  }
}
