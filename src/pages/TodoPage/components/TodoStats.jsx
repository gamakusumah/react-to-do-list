import React from 'react';
import { StatWidget } from '@/components/StatWidget';
import { Icon } from '@/components/icons';

/**
 * @typedef {Object} TodoStatsProps
 * @property {number} task
 * @property {number} active
 * @property {number} done
 */

/**
 * @extends {React.Component<TodoStatsProps>}
 */
export class TodoStats extends React.Component {
  render() {
    return (
      <div className="mb-2.5 flex gap-1.5 px-4.5 py-0">
        <StatWidget
          label="Task"
          value={this.props.task}
          variant="lead"
          Icon={Icon.ClipboardList}
        />
        <StatWidget
          label="Active"
          value={this.props.active}
          variant="info"
          Icon={Icon.LayoutList}
        />
        <StatWidget
          label="Done"
          value={this.props.done}
          variant="success"
          Icon={Icon.SquareCheck}
        />
      </div>
    );
  }
}
