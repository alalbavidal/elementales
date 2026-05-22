
"use client";
import { useEffect, useRef } from "react";

const RUNES = ['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ','ᛁ','ᛃ','ᛇ','ᛈ','ᛉ','ᛊ','ᛏ','ᛒ','ᛖ','ᛗ','ᛚ','ᛜ','ᛞ','ᛟ'];

export default function FloatingRunes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    for (let i = 0; i < 16; i++) {
      const el = document.createElement("span");
      el.textContent = RUNES[Math.floor(Math.random() * RUNES.length)];
      el.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        font-size: ${20 + Math.random() * 55}px;
        color: #607848;
        opacity: 0.055;
        pointer-events: none;
        z-index: 0;
        user-select: none;
        font-family: serif;
        animation: floatRune ${25 + Math.random() * 35}s linear ${-Math.random() * 40}s infinite;
      `;
      ref.current.appendChild(el);
    }
  }, []);

  return <div ref={ref} className="fixed inset-0 overflow-hidden pointer-events-none z-0" />;
}