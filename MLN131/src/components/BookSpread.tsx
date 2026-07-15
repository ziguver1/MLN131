import React from 'react';

interface BookSpreadProps {
  children: React.ReactNode;
}

/**
 * BookSpread serves as a React Fragment wrapper to group page pairs logically 
 * without breaking react-pageflip's expectation of flat sibling DOM structures.
 */
export const BookSpread = React.memo(({ children }: BookSpreadProps) => {
  return <>{children}</>;
});

BookSpread.displayName = 'BookSpread';
