"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;
    let x = 0, y = 0, ringX = 0, ringY = 0, frame = 0;
    const onMove = (event: MouseEvent) => {
      x = event.clientX; y = event.clientY;
      cursor.style.left = x + "px"; cursor.style.top = y + "px";
    };
    const onOver = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) ring.classList.add("hovered");
    };
    const onOut = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest("a, button")) ring.classList.remove("hovered");
    };
    const animate = () => {
      ringX += (x - ringX) * .14; ringY += (y - ringY) * .14;
      ring.style.left = ringX + "px"; ring.style.top = ringY + "px";
      frame = requestAnimationFrame(animate);
    };
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    frame = requestAnimationFrame(animate);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <><div ref={cursorRef} className="cursor hidden md:block" /><div ref={ringRef} className="cursor-ring hidden md:block" /></>;
}