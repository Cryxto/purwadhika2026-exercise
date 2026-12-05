import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";

const SWIPE_DISTANCE = 40;
const FLIP_KEYS = ["Enter", " ", "ArrowLeft", "ArrowRight"];

type Point = { readonly x: number; readonly y: number };

export function useFlipCard() {
  const [flipped, setFlipped] = useState(false);
  const pointerStart = useRef<Point | null>(null);
  const justSwiped = useRef(false);

  const flip = () => setFlipped((value) => !value);

  const handlers = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      pointerStart.current = { x: event.clientX, y: event.clientY };
      justSwiped.current = false;
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      const start = pointerStart.current;
      pointerStart.current = null;
      if (start === null) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) >= SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy) * 1.5) {
        justSwiped.current = true;
        flip();
      }
    },
    onPointerCancel: () => {
      pointerStart.current = null;
    },
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (justSwiped.current) {
        justSwiped.current = false;
        return;
      }
      if (event.target instanceof Element && event.target.closest("a") !== null) return;
      flip();
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return;
      if (FLIP_KEYS.includes(event.key)) {
        event.preventDefault();
        flip();
      }
    },
  };

  return { flipped, handlers };
}
