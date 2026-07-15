import React, { forwardRef } from 'react';

interface BookPageProps extends React.HTMLAttributes<HTMLDivElement> {
  bgImage: string;
  isCover?: boolean;
  side?: 'left' | 'right';
  children?: React.ReactNode;
  pageNumber?: number;
}

export const BookPage = React.memo(
  forwardRef<HTMLDivElement, BookPageProps>(
    ({ bgImage, isCover = false, side, children, pageNumber, className = '', style, ...rest }, ref) => {
      return (
        <div
          ref={ref}
          className={`page-outer ${className}`}
          style={{
            ...style,
            boxShadow: isCover ? '0 12px 36px rgba(0,0,0,0.6)' : 'inset 0 0 35px rgba(0,0,0,0.08)',
            padding: 0,
            margin: 0
          }}
          data-density={isCover ? "hard" : "soft"}
          {...rest}
        >
          <div
            className="page-inner"
            style={{
              position: 'relative',
              overflow: 'hidden',
              width: '100%',
              height: '100%',
              backgroundSize: '100% 100%',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundImage: `url(${bgImage})`,
              margin: 0,
              padding: 0
            }}
          >
            {children}
            
            {/* Realistic spine curvature shadow roll overlay */}
            {!isCover && side === 'left' && (
              <div className="absolute top-0 bottom-0 right-0 w-[45px] bg-gradient-to-r from-transparent to-black/[0.22] pointer-events-none z-10" />
            )}
            {!isCover && side === 'right' && (
              <div className="absolute top-0 bottom-0 left-0 w-[45px] bg-gradient-to-l from-transparent to-black/[0.22] pointer-events-none z-10" />
            )}
          </div>
        </div>
      );
    }
  )
);

BookPage.displayName = 'BookPage';
