"use client";
// Listă cu intrare, ieșire și rearanjare. Exact lucrul pentru care merită Motion.
import { AnimatePresence, motion, MotionConfig } from "motion/react";

export function ListaVie({ elemente, sterge }: { elemente: { id: string; text: string }[]; sterge: (id: string) => void }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", visualDuration: 0.3, bounce: 0.1 }}>
      <ul className="grid gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {elemente.map((e) => (
            <motion.li key={e.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="flex items-center justify-between rounded-lg border p-3">
              {e.text}
              <button type="button" onClick={() => sterge(e.id)} aria-label={`Șterge ${e.text}`} className="size-11">✕</button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </MotionConfig>
  );
}
