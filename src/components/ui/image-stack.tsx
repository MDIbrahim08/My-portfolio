"use client";

import { useState } from "react";
import { motion, PanInfo } from "framer-motion";
import { playTick } from "@/lib/sfx";

interface ImgStackProps {
  images: string[];
}

export default function ImgStack({ images }: ImgStackProps) {
  const [order, setOrder] = useState<number[]>(images.map((_, i) => i));

  const cycleNext = () => {
    playTick();
    setOrder((prev) => {
      const next = [...prev];
      const first = next.shift()!;
      next.push(first);
      return next;
    });
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 35 || Math.abs(info.offset.y) > 35) {
      cycleNext();
    }
  };

  return (
    <div className="relative flex items-center justify-center w-52 h-60 sm:w-64 sm:h-72 mx-auto my-1">
      {order.map((imgIdx, stackPos) => {
        const isTop = stackPos === 0;
        return (
          <motion.div
            key={imgIdx}
            onClick={isTop ? cycleNext : undefined}
            drag={isTop ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.35}
            onDragEnd={isTop ? handleDragEnd : undefined}
            animate={{
              x: stackPos * -8,
              y: stackPos * -5,
              rotate: stackPos === 0 ? 0 : -(2 + stackPos * 2.5),
              scale: 1 - stackPos * 0.03,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            style={{ zIndex: 50 - stackPos * 10, aspectRatio: "5/7" }}
            className={`absolute w-40 sm:w-48 overflow-hidden rounded-xl border border-white/20 bg-neutral-900 shadow-lg will-change-transform ${
              isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
            }`}
          >
            <img
              src={images[imgIdx]}
              alt={`Project photo ${imgIdx + 1}`}
              className="w-full h-full object-cover pointer-events-none select-none"
              draggable={false}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
