"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CustomCursor.module.css";

export default function CustomCursor() {
  const positionRef = useRef({ x: -100, y: -100 });
  const ringPositionRef = useRef({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isHoveringCode, setIsHoveringCode] = useState(false);
  
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    let animationFrameId;

    const onMouseMove = (e) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const render = () => {
      ringPositionRef.current.x += (positionRef.current.x - ringPositionRef.current.x) * 0.15;
      ringPositionRef.current.y += (positionRef.current.y - ringPositionRef.current.y) * 0.15;
      
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPositionRef.current.x}px, ${ringPositionRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      animationFrameId = requestAnimationFrame(render);
    };

    const handleMouseOver = (e) => {
      const isClickable = e.target.closest("button, a, input, select, textarea, [role='button']");
      setIsHovering(!!isClickable);

      const isCode = e.target.closest("code, pre");
      setIsHoveringCode(!!isCode);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className={`${styles.cursorDot} ${isHoveringCode ? styles.codeHover : ""}`}
      />
      <div
        ref={ringRef}
        className={`${styles.cursorRing} ${isHovering ? styles.hovering : ""}`}
      >
        <div className={`${styles.cursorRingInner} ${isHoveringCode ? styles.codeHoverRing : ""}`} />
      </div>
    </>
  );
}
