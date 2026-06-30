import React from 'react';
import { Checkbox } from '@/components/Checkbox';
import { Input } from '@/components/Input';
import { cn } from '@/lib/utils';
import { Icon } from '@/components/icons';

/**
 * @typedef {Object} TaskItemProps
 * @property {boolean} checked
 * @property {string} label
 * @property {() => void} onCheck
 * @property {(value: string) => void} onChangeInput
 * @property {(value: string) => void} onBlurInput
 * @property {() => void} onClickDelete
 */

/**
 * @extends {React.Component<TaskItemProps>}
 */
export class TaskItem extends React.Component {
  state = {
    isEditing: false,
    editingValue: '',
  };

  /**
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event
   */
  handleInputOnChange = (event) => {
    this.setState({ editingValue: event.currentTarget.value });
    this.props.onChangeInput?.(event);
  };

  /**
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event
   */
  handleInputOnBlur = (event) => {
    this.setState({ isEditing: false });
    this.props.onBlurInput?.(event);
  };

  handleButtonEditOnClick = () => {
    this.setState((prevState) => ({
      isEditing: !prevState.isEditing,
      editingValue: this.props.label,
    }));
  };

  handleButtonDeleteOnClick = () => {
    this.props.onClickDelete?.();
  };

  render() {
    return (
      <li className="group flex h-14.5 items-center gap-3 rounded-md border border-solid border-neutral-100 px-4.5 py-0">
        <Checkbox checked={this.props.checked} onChange={this.props.onCheck} />
        {this.state.isEditing ? (
          <Input
            value={this.state.editingValue}
            onChange={this.handleInputOnChange}
            onBlur={this.handleInputOnBlur}
          />
        ) : (
          <span
            className={cn(
              'flex-1 leading-[1.1875] font-medium',
              this.props.checked && 'line-through',
            )}
          >
            {this.props.label}
          </span>
        )}
        <div className="flex gap-3 opacity-0 group-hover:opacity-100">
          <button
            className="size-4 cursor-pointer border-none bg-none"
            onClick={this.handleButtonEditOnClick}
          >
            <Icon.SquarePen />
          </button>
          <button
            className="size-4 cursor-pointer border-none bg-none"
            onClick={this.handleButtonDeleteOnClick}
          >
            <Icon.Trash />
          </button>
        </div>
      </li>
    );
  }
}
