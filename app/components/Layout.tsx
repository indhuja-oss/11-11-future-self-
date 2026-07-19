"use client";

import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#050507] text-white">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-center px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        {children}
      </div>
    </main>
  );
}