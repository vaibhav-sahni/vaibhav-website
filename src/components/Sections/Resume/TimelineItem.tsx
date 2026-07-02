import {FC, memo} from 'react';

import type {TimelineItem} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItem}> = memo(({item}) => {
  const {title, date, location, content} = item;
  return (
    <div className="relative pb-10 pl-6 last:pb-0">
      {/* Orange dot centered on the parent's left border */}
      <span className="absolute left-0 top-2 block h-3 w-3 -translate-x-1/2 rounded-full bg-orange-500 ring-2 ring-neutral-100 dark:ring-neutral-900" />

      <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">{title}</h2>
      <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm">
        <span className="font-medium text-orange-500">{date}</span>
        <span className="text-neutral-400">·</span>
        <span className="italic text-neutral-500 dark:text-neutral-400">{location}</span>
      </div>
      {content && (
        <div className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{content}</div>
      )}
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
