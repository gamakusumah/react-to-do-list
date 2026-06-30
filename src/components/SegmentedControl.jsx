import React from 'react';
import { cn } from '../lib/utils';

/**
 * @typedef {Object} SegmentedControlProps
 * @property {{label:string, value: number}[]} segments
 * @property {value: number} selectedSegment
 * @property {(segment: {label:string, value: number}) => void} onSelectSegment
 */

/**
 * @extends {React.Component<SegmentedControlProps}
 */
export class SegmentedControl extends React.Component {
  /**
   * @param {React.MouseEvent<HTMLButtonElement>} event
   */
  handleSelectSegment = (event) => {
    const segment = {
      label: event.currentTarget.dataset.label,
      value: Number.parseInt(event.currentTarget.dataset.value, 10),
    };

    if (segment.value !== this.props.selectedSegment) {
      this.props.onSelectSegment(segment);
    }
  };

  render() {
    return (
      <nav className="inline-flex rounded-md bg-neutral-50 p-0.5">
        {this.props.segments.map((segment, index) => (
          <button
            key={index + segment.label}
            className={cn(
              'cursor-pointer rounded-[6px] border-none bg-none px-3.5 py-1.25 font-medium text-neutral-400',
              this.props.selectedSegment === segment.value &&
                'bg-white text-inherit',
            )}
            data-label={segment.label}
            data-value={segment.value}
            onClick={this.handleSelectSegment}
          >
            {segment.label}
          </button>
        ))}
      </nav>
    );
  }
}
