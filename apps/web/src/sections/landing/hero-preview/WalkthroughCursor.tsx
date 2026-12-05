import React, { useEffect, useState, useCallback } from 'react';

interface WalkthroughCursorProps {
  containerRef: React.RefObject<HTMLElement | null>;
  targetId: string | null;
  visible: boolean;
  isClicking: boolean;
  anchor?: { x: number; y: number };
}

interface CursorCoords {
  x: number;
  y: number;
  ready: boolean;
}

function scrollInternalAncestorIfNeeded(
  target: HTMLElement,
  container: HTMLElement
): void {
  let parent = target.parentElement;
  while (parent && parent !== container) {
    const style = window.getComputedStyle(parent);
    const isScrollableY =
      (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
      parent.scrollHeight > parent.clientHeight;

    if (isScrollableY) {
      const parentRect = parent.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const topPadding = 16;
      const bottomPadding = 16;

      if (targetRect.top < parentRect.top + topPadding) {
        parent.scrollTop -= parentRect.top + topPadding - targetRect.top;
      } else if (targetRect.bottom > parentRect.bottom - bottomPadding) {
        parent.scrollTop += targetRect.bottom - (parentRect.bottom - bottomPadding);
      }
    }
    parent = parent.parentElement;
  }
}

export const WalkthroughCursor: React.FC<WalkthroughCursorProps> = ({
  containerRef,
  targetId,
  visible,
  isClicking,
  anchor = { x: 0.55, y: 0.58 },
}) => {
  const [coords, setCoords] = useState<CursorCoords>({
    x: 40,
    y: 40,
    ready: false,
  });

  const updatePosition = useCallback(
    (allowScrollAdjust: boolean) => {
      if (!visible || !targetId || !containerRef.current) {
        return;
      }

      const container = containerRef.current;
      const candidates = container.querySelectorAll<HTMLElement>(
        `[data-walkthrough-target="${CSS.escape(targetId)}"]`
      );
      const target = Array.from(candidates).find((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      });

      if (!target) {
        return;
      }

      if (allowScrollAdjust) {
        scrollInternalAncestorIfNeeded(target, container);
      }

      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      if (containerRect.width === 0 || containerRect.height === 0) {
        return;
      }

      const rawX =
        targetRect.left - containerRect.left + targetRect.width * anchor.x;
      const rawY =
        targetRect.top - containerRect.top + targetRect.height * anchor.y;

      const clampedX = Math.max(8, Math.min(containerRect.width - 20, rawX));
      const clampedY = Math.max(8, Math.min(containerRect.height - 20, rawY));

      setCoords({
        x: Math.round(clampedX),
        y: Math.round(clampedY),
        ready: true,
      });
    },
    [containerRef, targetId, visible, anchor.x, anchor.y]
  );

  // Measure immediately and on next animation frame when target changes
  useEffect(() => {
    if (!visible || !targetId) {
      setCoords((prev) => ({ ...prev, ready: false }));
      return;
    }

    const raf1 = requestAnimationFrame(() => {
      updatePosition(true);
    });
    const raf2 = requestAnimationFrame(() => {
      updatePosition(false);
    });
    const settleTimer = setTimeout(() => {
      updatePosition(false);
    }, 120);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(settleTimer);
    };
  }, [targetId, visible, updatePosition]);

  // Recalculate when container resizes, viewport resizes, or internal containers scroll
  useEffect(() => {
    if (!visible || !containerRef.current) return;
    const container = containerRef.current;

    const handleViewportOrScroll = () => updatePosition(false);

    window.addEventListener('resize', handleViewportOrScroll);
    container.addEventListener('scroll', handleViewportOrScroll, true);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => updatePosition(false));
      observer.observe(container);
    }

    return () => {
      window.removeEventListener('resize', handleViewportOrScroll);
      container.removeEventListener('scroll', handleViewportOrScroll, true);
      observer?.disconnect();
    };
  }, [containerRef, visible, updatePosition]);

  if (!visible || !coords.ready) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-40 select-none will-change-transform transition-transform duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        transform: `translate3d(${coords.x}px, ${coords.y}px, 0)`,
      }}
    >
      {/* Subtle click feedback ring */}
      <span
        className={`absolute -left-2.5 -top-2.5 size-7 rounded-full border border-site-blue-400/75 bg-site-blue-400/15 transition-all duration-200 ease-out ${
          isClicking ? 'scale-110 opacity-100' : 'scale-50 opacity-0'
        }`}
      />

      {/* Restrained crisp pointer */}
      <div
        className={`relative transition-transform duration-150 ease-out ${
          isClicking ? 'scale-[0.85]' : 'scale-100'
        }`}
      >
        <svg
          className="w-4 h-4 -rotate-[10deg] drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 3L10.4 20.4L13.6 13.6L20.4 10.4L4 3Z"
            fill="#3080FF"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
};
