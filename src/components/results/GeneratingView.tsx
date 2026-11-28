import { motion, useReducedMotion } from "framer-motion";

export default function GeneratingView({ title }: { title: string }) {
  const reduce = useReducedMotion();
  return (
    <div role="status" aria-live="polite" className="py-10">
      <h1 className="max-w-[20ch] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-[46ch] text-lg text-ink/70">
        This usually takes under a minute. Keep this tab open.
      </p>

      <div className="mt-8 h-2.5 max-w-md overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
        {reduce ? (
          <div className="h-full w-1/2 bg-highlighter" />
        ) : (
          <motion.div
            className="h-full w-1/3 rounded-full bg-highlighter"
            animate={{ x: ["-100%", "300%"] }}
            transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
          />
        )}
      </div>
    </div>
  );
}