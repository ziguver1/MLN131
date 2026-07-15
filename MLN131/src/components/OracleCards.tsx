import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { artifacts, type Artifact } from '../data/artifact';
import Book, { type BookRef } from './Book';
import BookNavigation from './BookNavigation';
import ArtifactPanel from './ArtifactPanel';
import { BOOK_IMAGES } from '../config/assets';

export type InteractionState = 'IDLE' | 'SELECTED' | 'PICKED_UP' | 'DROPPED';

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

// Helper component for floating clone
interface FloatingCloneProps {
  artifact: Artifact;
  initialRect: { left: number; top: number; width: number; height: number };
  clickOffset: { x: number; y: number };
  onDrop: (id: number, x: number, y: number) => void;
}

function FloatingClone({ artifact, initialRect, clickOffset, onDrop }: FloatingCloneProps) {
  const currentPosRef = useRef<{ x: number; y: number }>({ x: initialRect.left, y: initialRect.top });
  const targetPosRef = useRef<{ x: number; y: number }>({ x: initialRect.left, y: initialRect.top });
  const elRef = useRef<HTMLDivElement>(null);

  // mousemove listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate target position based on mouse coordinate and offset
      targetPosRef.current = {
        x: e.clientX - clickOffset.x,
        y: e.clientY - clickOffset.y
      };
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [clickOffset]);

  // animation loop
  useEffect(() => {
    let animId: number;
    const lerp = (start: number, end: number, amt: number) => (1 - amt) * start + amt * end;

    const loop = () => {
      const el = elRef.current;
      if (!el) {
        animId = requestAnimationFrame(loop);
        return;
      }

      // Follow phase: lerp towards target clamping within page container bounds
      const isLeft = artifact.id <= 5;
      const pageEl = document.getElementById(isLeft ? 'left-page-container' : 'right-page-container');
      if (pageEl) {
        const pageRect = pageEl.getBoundingClientRect();
        
        const targetRelX = targetPosRef.current.x - pageRect.left;
        const targetRelY = targetPosRef.current.y - pageRect.top;

        const isPage1 = artifact.id <= 5;
        const isSpecial = artifact.id === 1 || artifact.id === 4 || artifact.id === 10;
        const radius = isPage1
          ? (isSpecial ? 101 : 86)
          : (isSpecial ? 101 : 72);

        let minX, maxX;
        if (isLeft) {
          minX = 20 + radius;
          maxX = 640 - 45 - radius;
        } else {
          minX = 45 + radius;
          maxX = 640 - 20 - radius;
        }

        const minY = 20 + radius;
        const maxY = 820 - 20 - radius;

        const clampedRelX = Math.max(minX, Math.min(maxX, targetRelX));
        const clampedRelY = Math.max(minY, Math.min(maxY, targetRelY));

        const screenTargetX = pageRect.left + clampedRelX;
        const screenTargetY = pageRect.top + clampedRelY;

        const nextX = lerp(currentPosRef.current.x, screenTargetX, 0.15);
        const nextY = lerp(currentPosRef.current.y, screenTargetY, 0.15);

        currentPosRef.current = { x: nextX, y: nextY };
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
      } else {
        const nextX = lerp(currentPosRef.current.x, targetPosRef.current.x, 0.15);
        const nextY = lerp(currentPosRef.current.y, targetPosRef.current.y, 0.15);

        currentPosRef.current = { x: nextX, y: nextY };
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [artifact]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    const centerX = currentPosRef.current.x + initialRect.width / 2;
    const centerY = currentPosRef.current.y + initialRect.height / 2;
    onDrop(artifact.id, centerX, centerY);
  };

  return (
    <div
      ref={elRef}
      id="floating-clone-element"
      onMouseDown={handleMouseDown}
      style={{
        position: 'fixed',
        left: `${initialRect.left}px`,
        top: `${initialRect.top}px`,
        width: `${initialRect.width}px`,
        height: `${initialRect.height}px`,
        zIndex: 9999,
        pointerEvents: 'auto', // Enforce pointer events so click hits clone
        cursor: 'grabbing',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transformOrigin: 'center center'
      }}
    >
      <motion.div
        animate={{ 
          scale: 1.08, // Visual feedback: scale 1.08
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        style={{ 
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 rounded-full blur-md bg-yellow-500/25 pointer-events-none" />
          <img
            src={`${import.meta.env.BASE_URL}images/${artifact.id}.png`}
            alt={artifact.title}
            className="object-contain brightness-115 drop-shadow-[0_20px_40px_rgba(238,215,161,0.95)]"
            style={{
              width: initialRect.width,
              height: initialRect.height
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function OracleCards() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const bookRef = useRef<BookRef>(null);

  // States for explicit deterministic FSM
  const [, setState] = useState<InteractionState>('IDLE');
  const [selectedArtifactId, setSelectedArtifactId] = useState<number | null>(null);
  const [pickedArtifactId, setPickedArtifactId] = useState<number | null>(null);
  const [popupArtifactId, setPopupArtifactId] = useState<number | null>(null);
  const [floatingArtifact, setFloatingArtifact] = useState<{
    id: number;
    rect: { left: number; top: number; width: number; height: number };
    clickOffset: { x: number; y: number };
  } | null>(null);
  const [artifactPositions, setArtifactPositions] = useState<Record<number, { x: number; y: number }>>(ORIGINAL_POSITIONS);
  const [bookLocked, setBookLocked] = useState<boolean>(false);

  const totalPages = 3; // 1: Bìa trước (Closed), 2: Spread giấy (Open), 3: Bìa sau (Closed)

  useEffect(() => {
    const checkAndPreloadAllAssets = async () => {
      const base = import.meta.env.BASE_URL || '/';
      const imageUrls = [
        BOOK_IMAGES.cover,
        BOOK_IMAGES.paper,
        BOOK_IMAGES.back,
        BOOK_IMAGES.bg,
        ...Array.from({ length: 10 }, (_, i) => `${base}images/${i + 1}.png`)
      ];
      
      const failedList: string[] = [];

      await Promise.all(
        imageUrls.map(async (url) => {
          try {
            const res = await fetch(url, { method: 'HEAD' });
            if (res.status === 404) {
              console.error(`404 Not Found: Asset failed to resolve at ${url}`);
              failedList.push(url);
              return;
            }

            await new Promise<void>((resolve, reject) => {
              const img = new Image();
              img.src = url;
              img.onload = () => resolve();
              img.onerror = () => reject(new Error(`Failed to load: ${url}`));
            });
          } catch (err) {
            console.error(`Error requesting asset URL: ${url}`, err);
            failedList.push(url);
          }
        })
      );

      if (failedList.length > 0) {
        setFailedUrls(failedList);
      } else {
        setImagesLoaded(true);
      }
    };

    checkAndPreloadAllAssets();
  }, []);

  // Single source of truth effect: close any active popups if current page changes
  useEffect(() => {
    setSelectedArtifactId(null);
    setPickedArtifactId(null);
    setFloatingArtifact(null);
    setBookLocked(false);
    setPopupArtifactId(null);
    setState('IDLE');
  }, [currentPage]);

  // Map 3D flip triggers to spreads with a 150ms delay if popup is active
  const handlePageFlip = useCallback((pageNum: number) => {
    if (popupArtifactId !== null) {
      setPopupArtifactId(null);
      setTimeout(() => {
        if (pageNum === 0) setCurrentPage(1);
        else if (pageNum === 1) setCurrentPage(2);
        else if (pageNum === 2) setCurrentPage(3);
      }, 150);
    } else {
      if (pageNum === 0) setCurrentPage(1);
      else if (pageNum === 1) setCurrentPage(2);
      else if (pageNum === 2) setCurrentPage(3);
    }
  }, [popupArtifactId]);

  const handlePrevPage = useCallback(() => {
    if (bookRef.current) {
      if (popupArtifactId !== null) {
        setPopupArtifactId(null);
        setTimeout(() => {
          if (bookRef.current) bookRef.current.flipPrev();
        }, 150);
      } else {
        bookRef.current.flipPrev();
      }
    }
  }, [popupArtifactId]);

  const handleNextPage = useCallback(() => {
    if (bookRef.current) {
      if (popupArtifactId !== null) {
        setPopupArtifactId(null);
        setTimeout(() => {
          if (bookRef.current) bookRef.current.flipNext();
        }, 150);
      } else {
        bookRef.current.flipNext();
      }
    }
  }, [popupArtifactId]);

  const handlePickup = useCallback((
    artifact: Artifact,
    rect: { left: number; top: number; width: number; height: number },
    clickOffset: { x: number; y: number }
  ) => {
    console.log("Pickup");
    setState('SELECTED');
    setSelectedArtifactId(artifact.id);
    setPickedArtifactId(artifact.id);
    setPopupArtifactId(artifact.id);
    setFloatingArtifact({ id: artifact.id, rect, clickOffset });
    setBookLocked(true);
    setState('PICKED_UP');
  }, []);

  const handleDrop = useCallback((artifactId: number, screenX: number, screenY: number) => {
    console.log("Drop");
    setState('DROPPED');

    const isLeft = artifactId <= 5;
    const pageRect = isLeft
      ? bookRef.current?.getLeftPageRect()
      : bookRef.current?.getRightPageRect();

    if (pageRect) {
      let pageX = screenX - pageRect.left;
      let pageY = screenY - pageRect.top;

      const isPage1 = artifactId <= 5;
      const isSpecial = artifactId === 1 || artifactId === 4 || artifactId === 10;
      const radius = isPage1
        ? (isSpecial ? 101 : 86)
        : (isSpecial ? 101 : 72);

      let minX, maxX;
      if (isLeft) {
        minX = 20 + radius;
        maxX = 640 - 45 - radius;
      } else {
        minX = 45 + radius;
        maxX = 640 - 20 - radius;
      }

      const minY = 20 + radius;
      const maxY = 820 - 20 - radius;

      pageX = Math.max(minX, Math.min(maxX, pageX));
      pageY = Math.max(minY, Math.min(maxY, pageY));

      setArtifactPositions(prev => ({
        ...prev,
        [artifactId]: { x: pageX, y: pageY }
      }));
    }

    setPickedArtifactId(null);
    setFloatingArtifact(null);
    setBookLocked(false);
    setSelectedArtifactId(null);
    setState('IDLE');
  }, []);

  const handleClosePanel = useCallback(() => {
    if (pickedArtifactId !== null) {
      // If closing panel while dragging, perform drop at original or current screen pos
      const el = document.getElementById('floating-clone-element');
      if (el) {
        const rect = el.getBoundingClientRect();
        handleDrop(pickedArtifactId, rect.left + rect.width / 2, rect.top + rect.height / 2);
      } else {
        setPickedArtifactId(null);
        setFloatingArtifact(null);
        setBookLocked(false);
        setSelectedArtifactId(null);
        setState('IDLE');
      }
    }
    setPopupArtifactId(null);
  }, [pickedArtifactId, handleDrop]);

  // Global click listener to trigger Drop when clicking empty paper/screen areas
  useEffect(() => {
    if (pickedArtifactId === null) return;

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Ignore if clicking clone, popup sidebar, buttons or details dialog
      if (
        target.closest('#floating-clone-element') ||
        target.closest('.popup-container-class') ||
        target.closest('button') ||
        target.closest('a')
      ) {
        return;
      }

      const el = document.getElementById('floating-clone-element');
      if (el) {
        const rect = el.getBoundingClientRect();
        handleDrop(pickedArtifactId, rect.left + rect.width / 2, rect.top + rect.height / 2);
      }
    };

    const timer = setTimeout(() => {
      window.addEventListener('mousedown', handleGlobalClick);
    }, 50);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousedown', handleGlobalClick);
    };
  }, [pickedArtifactId, handleDrop]);

  const selectedArtifact = popupArtifactId ? (artifacts.find(a => a.id === popupArtifactId) ?? null) : null;
  const pickedArtifact = pickedArtifactId ? (artifacts.find(a => a.id === pickedArtifactId) ?? null) : null;

  return (
    <section 
      id="oracle" 
      className="py-20 border-t border-slate-900 bg-slate-950 relative overflow-hidden select-text z-10"
      style={{
        backgroundImage: `url(${BOOK_IMAGES.bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* 20% dark overlay for wood desk texture, placed at z-0 so it stays behind book */}
      <div className="absolute inset-0 bg-black/20 pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col items-center z-10">
        
        {/* Development Mode Image Error Display */}
        {failedUrls.length > 0 && import.meta.env.DEV && (
          <div className="w-full max-w-lg p-5 mb-8 rounded-2xl bg-red-950/80 border border-red-500/40 text-red-200 text-xs font-mono space-y-3 z-20 shadow-lg">
            <div className="font-bold text-sm text-red-400 flex items-center gap-2">
              ⚠️ Lỗi Tải Ảnh Cổ Thư (Development Mode):
            </div>
            <p className="text-gray-300">Không tìm thấy tài nguyên hình ảnh tại các đường dẫn sau (HTTP 404):</p>
            <ul className="list-disc list-inside space-y-1 bg-black/40 p-3 rounded-lg border border-red-500/10">
              {failedUrls.map((url, index) => (
                <li key={index} className="break-all text-red-300 select-text">{url}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Medieval Book Container with clean z-index layering */}
        <div className="w-full max-w-[1360px] flex flex-col items-center overflow-visible z-10">
          {imagesLoaded ? (
            <Book
              ref={bookRef}
              artifacts={artifacts}
              onPageFlip={handlePageFlip}
              currentPage={currentPage}
              selectedArtifactId={selectedArtifactId}
              pickedArtifactId={pickedArtifactId}
              artifactPositions={artifactPositions}
              onPickup={handlePickup}
              onDrop={handleDrop}
            />
          ) : (
            <div className="w-[1080px] max-w-full h-[700px] flex flex-col items-center justify-center bg-[#0d0f17]/50 rounded-[12px] border border-amber-900/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
              <div className="text-center space-y-4">
                <div className="w-12 h-12 border-2 border-amber-500/20 border-t-amber-500 rounded-full animate-spin mx-auto" />
                <p className="font-serif italic text-[#eed7a1]/70 text-xs tracking-[0.2em] uppercase animate-pulse">
                  Đang tải thư tịch cổ...
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Book Navigation controls (Disabled when an artifact is selected / book is locked) */}
        <BookNavigation
          onPrev={handlePrevPage}
          onNext={handleNextPage}
          currentPage={currentPage}
          totalPages={totalPages}
          canPrev={currentPage > 1 && !bookLocked}
          canNext={currentPage < totalPages && !bookLocked}
        />

        {/* Floating Detail Panel on the right */}
        <div className="popup-container-class">
          <ArtifactPanel
            artifact={selectedArtifact}
            onClose={handleClosePanel}
          />
        </div>

        {/* Dedicated floating overlay layer for picked up clone */}
        {pickedArtifact && floatingArtifact && (
          <FloatingClone
            artifact={pickedArtifact}
            initialRect={floatingArtifact.rect}
            clickOffset={floatingArtifact.clickOffset}
            onDrop={handleDrop}
          />
        )}

      </div>
    </section>
  );
}
