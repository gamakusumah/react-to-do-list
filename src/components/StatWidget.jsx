import React from 'react';
import { cn } from '../lib/utils';

const StatWidgetVariant = Object.freeze({
  LEAD: 'lead',
  SUCCESS: 'success',
  INFO: 'info',
});

const statWidgetVariantClass = Object.freeze({
  [StatWidgetVariant.LEAD]:
    'bg-linear-to-b from-lead-100 to-lead-200 text-lead-50',
  [StatWidgetVariant.SUCCESS]:
    'bg-linear-to-b from-success-100 to-success-200 text-success-50',
  [StatWidgetVariant.INFO]:
    'bg-linear-to-b from-info-100 to-info-200 text-info-50',
});

/**
 * @typedef {Object} StatWidgetProps
 * @property {string} label
 * @property {number} value
 * @property {'lead'|'success'|'info'} variant
 */

/**
 * @extends React.Component<StatWidgetProps>
 */
export class StatWidget extends React.Component {
  render() {
    const { Icon, label, value, variant } = this.props;

    return (
      <div
        className={cn(
          'flex-1 rounded-xl p-3',
          variant && statWidgetVariantClass[variant],
        )}
      >
        <div className="mb-2 block">{Icon && <Icon />}</div>
        <div className="flex items-end justify-between">
          <span className="text-sm font-bold">{label}</span>
          <span className="text-[40px] leading-10 font-bold">{value}</span>
        </div>
      </div>
    );
  }
}
