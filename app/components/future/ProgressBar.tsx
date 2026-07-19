"use client";

interface Props {
  current: number;
  total: number;
}

export default function ProgressBar({
  current,
  total,
}: Props) {
  return (
    <div className="fixed top-8 left-1/2 z-50 flex -translate-x-1/2 gap-3">

      {Array.from({ length: total }).map((_, i) => (

        <div
          key={i}
          className={`h-2 rounded-full transition-all duration-500 ${
            i === current
              ? "w-14 bg-violet-400"
              : "w-6 bg-white/20"
          }`}
        />

      ))}

    </div>
  );
}