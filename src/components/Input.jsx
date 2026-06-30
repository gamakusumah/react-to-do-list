import React from 'react';

/**
 * @typedef {Object} InputProps
 * @property {string} value
 * @property {string} type
 * @property {string} placeholder
 */

/**
 * @extends {React.Component<InputProps>}
 */
export class Input extends React.Component {
  render() {
    return (
      <input
        className="flex-1 border-none bg-transparent font-medium focus:outline-none"
        value={this.props.value}
        type={this.props.type}
        placeholder={this.props.placeholder}
        onChange={this.props.onChange}
        onBlur={this.props.onBlur}
        onKeyDown={this.props.onKeyDown}
      />
    );
  }
}
