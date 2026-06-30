import React from 'react';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { Icon } from '@/components/icons';

/**
 * @typedef {Object} TodoInputProps
 * @property {string} value
 * @property {boolean} disabledAdd
 * @property {(value: string) => void} onChange
 * @property {(value: string) => void} onAdd
 * @property {(value: string) => void} onKeyDown
 */

/**
 * @extends {React.Component<TodoInputProps>}
 */
export class TodoInput extends React.Component {
  handleAddNewTask = () => {
    this.props.onAdd?.(this.props.value);
  };

  render() {
    return (
      <div className="mb-2.5 px-4.5 py-2">
        <div className="flex items-center gap-3">
          <span>
            <Icon.PenLine />
          </span>
          <Input
            value={this.props.value}
            type="text"
            placeholder="Add a new task..."
            onChange={this.props.onChange}
            onKeyDown={this.props.onKeyDown}
          />
          <Button
            disabled={this.props.disabledAdd}
            onClick={this.handleAddNewTask}
          >
            <Icon.Plus /> Add
          </Button>
        </div>
      </div>
    );
  }
}
