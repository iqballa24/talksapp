import React from 'react';

const pulse = 'animate-pulse bg-gray-200 dark:bg-dark-secondary/60';

/** Placeholder rows shown while the chat or group list is loading. */
export const ListSkeleton: React.FC<{ rows?: number }> = ({ rows = 6 }) => (
  <ul
    className="flex flex-col divide-y dark:divide-dark-secondary/50 bg-white dark:bg-dark-third"
    aria-busy="true"
    aria-label="Loading"
  >
    {Array.from({ length: rows }, (_, i) => (
      <li key={i} className="p-3 flex flex-row space-x-2 items-center">
        <div className="w-2/12">
          <div className={`w-[49px] h-[49px] rounded-[50%] ${pulse}`} />
        </div>
        <div className="w-8/12 flex flex-col gap-2">
          <div className={`h-4 w-1/2 rounded ${pulse}`} />
          <div className={`h-3 w-3/4 rounded ${pulse}`} />
        </div>
        <div className="w-2/12 flex justify-end">
          <div className={`h-3 w-8 rounded ${pulse}`} />
        </div>
      </li>
    ))}
  </ul>
);

/** Placeholder bubbles shown while the messages of a chat are loading. */
export const MessagesSkeleton = () => (
  <div className="flex flex-col gap-4" aria-busy="true" aria-label="Loading">
    {[
      'w-1/3 self-start',
      'w-1/2 self-end',
      'w-2/5 self-start',
      'w-1/4 self-end',
      'w-1/2 self-start',
      'w-1/3 self-end',
    ].map((cls, i) => (
      <div key={i} className={`h-10 rounded-lg ${cls} ${pulse}`} />
    ))}
  </div>
);
