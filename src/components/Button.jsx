import React from 'react';
import { cn } from '../lib/utils';

export class Button extends React.Component {
  render() {
    const { children, disabled } = this.props;
    return (
      <button
        className={cn(
          'inline-flex cursor-pointer items-center gap-1 rounded-md border-none bg-neutral-900 px-2.5 py-1.5 text-center text-white',
          'disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400',
        )}
        disabled={disabled}
        onClick={this.props.onClick}
      >
        {children}
      </button>
    );
  }
}
