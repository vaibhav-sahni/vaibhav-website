import classNames from 'classnames';
import {CSSProperties, FC, memo, PointerEvent, ReactNode, useCallback, useEffect, useLayoutEffect, useRef} from 'react';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export type Rect = {x: number; y: number; w: number; h: number};

type Props = {
  id: string;
  title: string;
  className: string;
  z: number;
  active: boolean;
  rect: Rect | null;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMove: (id: string, rect: Rect) => void;
  children: ReactNode;
};

const isNarrow = () => window.matchMedia('(max-width: 1099px)').matches;

const Window: FC<Props> = memo(
  ({id, title, className, z, active, rect, onFocus, onClose, onMinimize, onMove, children}) => {
    const ref = useRef<HTMLElement>(null);
    const drag = useRef<{dx: number; dy: number; w: number; h: number} | null>(null);

    // Grow out of the desktop icon that opens this window.
    useIsoLayoutEffect(() => {
      const icon = document.querySelector(`[data-icon="${id}"] svg`);
      const win = ref.current;
      if (!icon || !win) return;
      const a = icon.getBoundingClientRect();
      const b = win.getBoundingClientRect();
      win.style.transformOrigin = `${a.left + a.width / 2 - b.left}px ${a.top + a.height / 2 - b.top}px`;
    }, [id]);

    const startDrag = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        onFocus(id);
        if (e.button !== 0 || isNarrow() || (e.target as HTMLElement).closest('button') || !ref.current) return;
        const box = ref.current.getBoundingClientRect();
        drag.current = {dx: e.clientX - box.left, dy: e.clientY - box.top, w: box.width, h: box.height};
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      [id, onFocus],
    );

    const moveDrag = useCallback(
      (e: PointerEvent<HTMLDivElement>) => {
        const d = drag.current;
        if (!d) return;
        const maxX = window.innerWidth - 80;
        const maxY = window.innerHeight - 80;
        const x = Math.min(Math.max(e.clientX - d.dx, -d.w + 80), maxX);
        const y = Math.min(Math.max(e.clientY - d.dy, 0), maxY);
        onMove(id, {x, y, w: d.w, h: d.h});
      },
      [id, onMove],
    );

    const endDrag = useCallback(() => {
      drag.current = null;
    }, []);

    const handleFocus = useCallback(() => onFocus(id), [id, onFocus]);
    const handleClose = useCallback(() => onClose(id), [id, onClose]);
    const handleMinimize = useCallback(() => onMinimize(id), [id, onMinimize]);

    const style: CSSProperties = rect
      ? {zIndex: z, left: rect.x, top: rect.y, width: rect.w, height: rect.h, right: 'auto', bottom: 'auto'}
      : {zIndex: z};

    return (
      <section
        aria-label={title}
        className={classNames('win', className, {'win-active': active})}
        id={id}
        onPointerDown={handleFocus}
        ref={ref}
        style={style}>
        <div
          className="win-bar"
          onPointerCancel={endDrag}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}>
          <span className="win-title">{title}</span>
          <span className="win-controls">
            <button aria-label={`Minimise ${title}`} className="win-btn press" onClick={handleMinimize} type="button">
              <svg aria-hidden="true" height="10" viewBox="0 0 10 10" width="10">
                <path d="M1 8h8" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
            </button>
            <button
              aria-label={`Close ${title}`}
              className="win-btn win-close press"
              onClick={handleClose}
              type="button">
              <svg aria-hidden="true" height="10" viewBox="0 0 10 10" width="10">
                <path d="M1 1l8 8M9 1l-8 8" stroke="#FFFFFF" strokeWidth="2" />
              </svg>
            </button>
          </span>
        </div>
        <div className="win-body">{children}</div>
      </section>
    );
  },
);

export default Window;
