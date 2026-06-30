import React from 'react';

/**
 * @typedef {Object} PanelProps
 * @property {React.Component} header
 * @property {React.Component} body
 */

/**
 * @extends {React.Component<PanelProps>}
 */
export class Panel extends React.Component {
  render() {
    return (
      <section className="rounded-xl border border-solid border-neutral-100 bg-white">
        <div className="border-b border-solid border-neutral-100 p-3.5">
          {this.props.header}
        </div>
        <div className="p-3.5">{this.props.body}</div>
      </section>
    );
  }
}
