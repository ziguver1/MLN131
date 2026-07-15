import React, { useImperativeHandle, forwardRef, useRef } from 'react';
import { motion } from 'framer-motion';
import ArtifactIcon from './ArtifactIcon';
import type { Artifact } from '../data/artifact';
import { BOOK_IMAGES } from '../config/assets';

interface BookProps {
  artifacts: Artifact[];
  onPageFlip: (pageNum: number) => void;
  currentPage: number;
  selectedArtifactId: number | null;
  pickedArtifactId: number | null;
  artifactPositions: Record<number, { x: number; y: number }>;
  onPickup: (
    artifact: Artifact,
    rect: { left: number; top: number; width: number; height: number },
    clickOffset: { x: number; y: number }
  ) => void;
  onDrop: (artifactId: number, screenX: number, screenY: number) => void;
}

export interface BookRef {
  flipPrev: () => void;
  flipNext: () => void;
  getLeftPageRect: () => DOMRect | null;
  getRightPageRect: () => DOMRect | null;
}

const ORIGINAL_POSITIONS: Record<number, { x: number; y: number }> = {
  1: { x: 205, y: 197 },
  2: { x: 461, y: 246 },
  3: { x: 218, y: 443 },
  4: { x: 474, y: 508 },
  5: { x: 320, y: 672 },
  6: { x: 435, y: 197 },
  7: { x: 179, y: 246 },
  8: { x: 422, y: 443 },
  9: { x: 166, y: 508 },
  10: { x: 320, y: 672 }
};

export const Book = React.memo(
  forwardRef<BookRef, BookProps>(({
    artifacts,
    onPageFlip,
    currentPage,
    selectedArtifactId,
    pickedArtifactId,
    artifactPositions,
    onPickup,
    onDrop
  }, ref) => {
    // Page refs for absolute boundary tracking
    const leftPageRef = useRef<HTMLDivElement>(null);
    const rightPageRef = useRef<HTMLDivElement>(null);

    // Filter artifacts for left and right pages of the spread
    const leftPageArtifacts = artifacts.filter(a => a.id >= 1 && a.id <= 5);
    const rightPageArtifacts = artifacts.filter(a => a.id >= 6 && a.id <= 10);

    // Expose flip functions and page rect getters via imperative ref
    useImperativeHandle(ref, () => ({
      flipPrev: () => {
        if (selectedArtifactId === null) {
          if (currentPage === 2) onPageFlip(0); // Open -> Closed Front
          else if (currentPage === 3) onPageFlip(1); // Closed Back -> Open
        }
      },
      flipNext: () => {
        if (selectedArtifactId === null) {
          if (currentPage === 1) onPageFlip(1); // Closed Front -> Open
          else if (currentPage === 2) onPageFlip(2); // Open -> Closed Back
        }
      },
      getLeftPageRect: () => leftPageRef.current?.getBoundingClientRect() ?? null,
      getRightPageRect: () => rightPageRef.current?.getBoundingClientRect() ?? null
    }));

    const isClosedFront = currentPage === 1;
    const isClosedBack = currentPage === 3;
    const isOpen = currentPage === 2;

    // Shift container horizontally to center the active cover page on the wood desk
    const containerX = isClosedFront ? -320 : isClosedBack ? 320 : 0;

    // Rotation angles for left and right physical panels
    const leftRotateY = isClosedFront ? 180 : 0;
    const rightRotateY = isClosedBack ? -180 : 0;

    // Click handlers for pages (clicking empty paper drops the item)
    const handleLeftPageClick = (e: React.MouseEvent) => {
      if (pickedArtifactId !== null) {
        const cloneEl = document.getElementById('floating-clone-element');
        if (cloneEl) {
          const cloneRect = cloneEl.getBoundingClientRect();
          onDrop(pickedArtifactId, cloneRect.left + cloneRect.width / 2, cloneRect.top + cloneRect.height / 2);
        } else {
          onDrop(pickedArtifactId, e.clientX, e.clientY);
        }
      } else if (isOpen) {
        onPageFlip(0); // Flip back to Front Cover
      }
    };

    const handleRightPageClick = (e: React.MouseEvent) => {
      if (pickedArtifactId !== null) {
        const cloneEl = document.getElementById('floating-clone-element');
        if (cloneEl) {
          const cloneRect = cloneEl.getBoundingClientRect();
          onDrop(pickedArtifactId, cloneRect.left + cloneRect.width / 2, cloneRect.top + cloneRect.height / 2);
        } else {
          onDrop(pickedArtifactId, e.clientX, e.clientY);
        }
      } else if (isOpen) {
        onPageFlip(2); // Flip forward to Back Cover
      }
    };

    const handleFrontCoverClick = () => {
      if (selectedArtifactId === null && isClosedFront) {
        onPageFlip(1); // Flip open
      }
    };

    const handleBackCoverClick = () => {
      if (selectedArtifactId === null && isClosedBack) {
        onPageFlip(1); // Flip open
      }
    };

    const handleIconClick = (art: Artifact, e: React.MouseEvent) => {
      e.stopPropagation();

      // Read bounding client rect and click offsets BEFORE any React state changes
      const iconEl = e.currentTarget as HTMLElement;
      const rect = iconEl.getBoundingClientRect();
      const clickOffset = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      if (pickedArtifactId !== null) {
        if (pickedArtifactId === art.id) {
          // Click same icon again to Drop
          const cloneEl = document.getElementById('floating-clone-element');
          if (cloneEl) {
            const cloneRect = cloneEl.getBoundingClientRect();
            onDrop(art.id, cloneRect.left + cloneRect.width / 2, cloneRect.top + cloneRect.height / 2);
          } else {
            onDrop(art.id, e.clientX, e.clientY);
          }
        } else {
          // Failsafe: Drop A first at its current clone coordinate, then pickup B
          const prevId = pickedArtifactId;
          const cloneEl = document.getElementById('floating-clone-element');
          if (cloneEl) {
            const cloneRect = cloneEl.getBoundingClientRect();
            onDrop(prevId, cloneRect.left + cloneRect.width / 2, cloneRect.top + cloneRect.height / 2);
          } else {
            onDrop(prevId, e.clientX, e.clientY);
          }

          // Trigger pickup B in next execution block
          setTimeout(() => {
            onPickup(art, rect, clickOffset);
          }, 0);
        }
      } else {
        // Click to pick up
        onPickup(art, rect, clickOffset);
      }
    };

    return (
      <div className="relative flex justify-center items-center select-none py-12 overflow-visible w-full h-[940px] z-10 animate-none">
        {/* Dynamic centered container */}
        <motion.div
          animate={{ x: containerX }}
          transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
          className="relative flex h-[820px] bg-transparent border-0 rounded-[16px] overflow-visible w-[1280px] animate-none"
          style={{ perspective: 2000 }}
        >
          {/* LEFT PHYSICAL PANEL */}
          <motion.div
            animate={{ rotateY: leftRotateY }}
            transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
            className={`absolute left-0 top-0 w-[640px] h-full transform-style-3d select-none animate-none ${
              selectedArtifactId !== null ? 'cursor-default' : 'cursor-pointer'
            }`}
            style={{
              zIndex: isClosedFront ? 20 : 10,
              pointerEvents: 'auto',
              transformOrigin: 'right center'
            }}
            onClick={isClosedFront ? handleFrontCoverClick : handleLeftPageClick}
          >
            {/* Front Face: Left Paper Page */}
            <div
              ref={leftPageRef}
              id="left-page-container"
              className="absolute inset-0 backface-hidden rounded-l-[12px] border-y-4 border-l-4 border-[#322312] shadow-[inset_0_0_35px_rgba(0,0,0,0.08)] bg-[#24170a] overflow-hidden"
              style={{
                backgroundImage: `url(${BOOK_IMAGES.paper})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            >
              {/* Artifact Icons Layer (Full Page bounds) */}
              <div className="absolute inset-0 pointer-events-none z-20">
                {leftPageArtifacts.map((art) => {
                  const pos = artifactPositions[art.id] || ORIGINAL_POSITIONS[art.id];
                  const isPicked = pickedArtifactId === art.id;
                  return (
                    <div
                      id={`art-icon-container-${art.id}`}
                      key={art.id}
                      className="artifact-icon-hitbox"
                      style={{
                        position: 'absolute',
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        transform: 'translate(-50%, -50%)',
                        margin: 0,
                        padding: 0,
                        zIndex: 20,
                        opacity: isPicked ? 0 : 1, // Hide original when cloned in overlay
                        pointerEvents: 'auto'
                      }}
                    >
                      <ArtifactIcon
                        artifact={art}
                        onClick={(e) => handleIconClick(art, e)}
                        isSelected={isPicked}
                        isPickedUp={isPicked}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="absolute inset-0 p-12 flex flex-col justify-between pointer-events-none z-10">
                <div className="flex justify-between items-center border-b border-amber-950/10 pb-2">
                  <span className="font-serif italic text-[11px] text-amber-950/50">Phần I: Hiện Tượng 01 - 05</span>
                  <span className="font-serif italic text-[11px] text-amber-950/50">Lưu Trữ Quốc Gia</span>
                </div>

                {/* Empty spacer to push footer down */}
                <div className="flex-1" />

                <div className="text-center font-serif text-[12px] text-amber-950/40 select-none">
                  — II —
                </div>
              </div>
              
              {/* Central Spine Shadow overlay */}
              <div className="absolute top-0 bottom-0 right-0 w-[45px] bg-gradient-to-r from-transparent to-black/[0.22] pointer-events-none z-10" />

              {/* Page corner hover grab targets */}
              {isOpen && selectedArtifactId === null && (
                <>
                  <div className="absolute top-0 left-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleLeftPageClick(e); }} />
                  <div className="absolute bottom-0 left-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleLeftPageClick(e); }} />
                </>
              )}
            </div>

            {/* Back Face: Front Cover */}
            <div
              className="absolute inset-0 backface-hidden rounded-[12px] border-4 border-[#322312] shadow-[0_35px_80px_rgba(0,0,0,0.9)] bg-[#1a0f07] overflow-hidden"
              style={{
                transform: 'rotateY(180deg)',
                backgroundImage: `url(${BOOK_IMAGES.cover})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 flex flex-col justify-between p-12 text-center text-amber-950 pointer-events-none select-none">
                <div className="mt-8">
                  <span className="text-[10px] tracking-[0.3em] font-serif uppercase font-bold text-amber-900/60 block">DOCUMENTUM</span>
                  <div className="w-12 h-[1px] bg-amber-900/30 mx-auto my-3" />
                </div>
                
                <div className="my-auto space-y-4">
                  <p className="text-sm font-serif italic text-amber-900/70 max-w-[280px] mx-auto leading-relaxed">
                    Nghiên cứu phân loại hiện tượng văn hóa, tín ngưỡng và dị đoan tại Việt Nam.
                  </p>
                </div>

                <div className="mb-4">
                  <span className="text-[9px] tracking-[0.2em] font-serif uppercase font-bold text-amber-900/50 block">MUSEUM ARCHIVE</span>
                </div>
              </div>

              {/* Cover corner hover grab targets */}
              {isClosedFront && selectedArtifactId === null && (
                <>
                  <div className="absolute top-0 right-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleFrontCoverClick(); }} />
                  <div className="absolute bottom-0 right-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleFrontCoverClick(); }} />
                </>
              )}
            </div>
          </motion.div>

          {/* RIGHT PHYSICAL PANEL */}
          <motion.div
            animate={{ rotateY: rightRotateY }}
            transition={{ duration: 0.85, ease: [0.25, 1, 0.5, 1] }}
            className={`absolute left-[640px] top-0 w-[640px] h-full transform-style-3d select-none animate-none ${
              selectedArtifactId !== null ? 'cursor-default' : 'cursor-pointer'
            }`}
            style={{
              zIndex: isClosedBack ? 20 : 10,
              pointerEvents: 'auto',
              transformOrigin: 'left center'
            }}
            onClick={isClosedBack ? handleBackCoverClick : handleRightPageClick}
          >
            {/* Front Face: Right Paper Page */}
            <div
              ref={rightPageRef}
              id="right-page-container"
              className="absolute inset-0 backface-hidden rounded-r-[12px] border-y-4 border-r-4 border-[#322312] shadow-[inset_0_0_35px_rgba(0,0,0,0.08)] bg-[#24170a] overflow-hidden"
              style={{
                backgroundImage: `url(${BOOK_IMAGES.paper})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            >
              {/* Artifact Icons Layer (Full Page bounds) */}
              <div className="absolute inset-0 pointer-events-none z-20">
                {rightPageArtifacts.map((art) => {
                  const pos = artifactPositions[art.id] || ORIGINAL_POSITIONS[art.id];
                  const isPicked = pickedArtifactId === art.id;
                  return (
                    <div
                      id={`art-icon-container-${art.id}`}
                      key={art.id}
                      className="artifact-icon-hitbox"
                      style={{
                        position: 'absolute',
                        left: `${pos.x}px`,
                        top: `${pos.y}px`,
                        transform: 'translate(-50%, -50%)',
                        margin: 0,
                        padding: 0,
                        zIndex: 20,
                        opacity: isPicked ? 0 : 1, // Hide original when cloned in overlay
                        pointerEvents: 'auto'
                      }}
                    >
                      <ArtifactIcon
                        artifact={art}
                        onClick={(e) => handleIconClick(art, e)}
                        isSelected={isPicked}
                        isPickedUp={isPicked}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="absolute inset-0 p-12 flex flex-col justify-between pointer-events-none z-10">
                <div className="flex justify-between items-center border-b border-amber-950/10 pb-2">
                  <span className="font-serif italic text-[11px] text-amber-950/50">Học Thuyết &amp; Minh Chứng</span>
                  <span className="font-serif italic text-[11px] text-amber-950/50">Phần II: Hiện Tượng 06 - 10</span>
                </div>

                {/* Empty spacer to push footer down */}
                <div className="flex-1" />

                <div className="text-center font-serif text-[12px] text-amber-950/40 select-none">
                  — III —
                </div>
              </div>
              
              {/* Central Spine Shadow overlay */}
              <div className="absolute top-0 bottom-0 left-0 w-[45px] bg-gradient-to-l from-transparent to-black/[0.22] pointer-events-none z-10" />

              {/* Page corner hover grab targets */}
              {isOpen && selectedArtifactId === null && (
                <>
                  <div className="absolute top-0 right-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleRightPageClick(e); }} />
                  <div className="absolute bottom-0 right-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleRightPageClick(e); }} />
                </>
              )}
            </div>

            {/* Back Face: Back Cover */}
            <div
              className="absolute inset-0 backface-hidden rounded-[12px] border-4 border-[#322312] shadow-[0_35px_80px_rgba(0,0,0,0.9)] bg-[#1a0f07] overflow-hidden"
              style={{
                transform: 'rotateY(180deg)',
                backgroundImage: `url(${BOOK_IMAGES.back})`,
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 bg-black/20 mix-blend-multiply pointer-events-none" />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 text-amber-950 pointer-events-none select-none">
                <div className="space-y-4 max-w-[280px]">
                  <div className="w-10 h-10 border border-amber-900/40 rounded-full mx-auto flex items-center justify-center text-amber-900">
                    ✦
                  </div>
                  <h2 className="text-2xl font-serif uppercase tracking-widest text-amber-900">KẾT THÚC</h2>
                  <p className="text-xs font-serif italic text-amber-900/60 leading-relaxed">
                    "Tri thức khoa học bảo vệ lý trí trước bóng tối của mê tín cuồng tín."
                  </p>
                </div>
              </div>

              {/* Cover corner hover grab targets */}
              {isClosedBack && selectedArtifactId === null && (
                <>
                  <div className="absolute top-0 left-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleBackCoverClick(); }} />
                  <div className="absolute bottom-0 left-0 w-24 h-24 cursor-grab z-30 pointer-events-auto" onClick={(e) => { e.stopPropagation(); handleBackCoverClick(); }} />
                </>
              )}
            </div>
          </motion.div>

          {/* Central Spine Line Detail Overlay */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[4px] bg-black/45 shadow-[0_0_10px_rgba(0,0,0,0.85)] -translate-x-1/2 z-30 pointer-events-none animate-none" />
          <div className="absolute top-0 bottom-0 left-[calc(50%-22px)] w-[22px] bg-gradient-to-r from-transparent to-black/25 pointer-events-none z-30 animate-none" />
          <div className="absolute top-0 bottom-0 left-1/2 w-[22px] bg-gradient-to-r from-black/25 to-transparent pointer-events-none z-30 animate-none" />
        </motion.div>
      </div>
    );
  })
);

Book.displayName = 'Book';
export default Book;
