"use client";

import { ReactNode } from "react";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function SlideLayout({
  children,
  className = "",
}: SlideLayoutProps) {
  return (
    <main
      className={`
        relative
        h-[100svh]
        w-full
        overflow-hidden
        bg-black
        text-white
        ${className}
      `}
    >
      <div
        className="
          relative
          z-10
          flex
          h-full
          w-full
          items-center
          justify-center
          px-6
          py-6
        "
      >
        <div
          className="
            relative
            flex
            h-full
            w-full
            max-w-[1200px]
            flex-col
            items-center
            justify-center
          "
        >
          {children}
        </div>
      </div>
    </main>
  );
}