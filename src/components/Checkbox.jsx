import React from 'react';
import { cn } from '../lib/utils';

/**
 * @typedef {Object} CheckboxProps
 * @property {boolean} checked
 */

/**
 * @extends {React.Component<CheckboxProps>}
 */
export class Checkbox extends React.Component {
  render() {
    return (
      <label className="relative flex cursor-pointer">
        <input
          className="peer absolute h-0 w-0 cursor-pointer opacity-0"
          type="checkbox"
          checked={this.props.checked}
          onChange={this.props.onChange}
        />
        <span
          className={cn(
            'margin-0 inline-block size-5 rounded-[6px] bg-white',
            'border border-solid border-neutral-100',
            'peer-checked:border-blue peer-checked:after:block',
            'after:mt-[50%] after:ml-[50%] after:size-3.5 after:translate-x-[-50%] after:translate-y-[-50%]',
            "after:bg-[url('./assets/images/icon-check.svg')]",
          )}
        ></span>
      </label>
    );
  }
}
