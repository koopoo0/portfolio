"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 200); // 200px以上スクロールしたら表示
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null; // visibleがfalseのときは何もレンダリングしない

  return (
    <a
      href="#"
      className="
        fixed bottom-10 right-10 z-50
        flex items-center justify-center
        w-15 h-15
        rounded-full
        bg-[rgba(107,114,128,0.1)]
        text-[rgb(var(--color-text-strong))]
        shadow-md
        hover:scale-110 hover:bg-[rgba(107,114,128,0.2)]
        transition
      "
      aria-label="ページトップへ"
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  );
}
