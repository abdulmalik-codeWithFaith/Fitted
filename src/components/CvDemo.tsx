import { motion, useReducedMotion } from "framer-motion";
import Mark from "./Mark";

/**
 * Hero visual: a job post on the right, a CV on the left. The highlighter
 * marks the job's requirements first, then the matching words in the CV.
 * It plays once on load and ends in a static, readable state.
 */
export default function CvDemo() {
  const reduce = useReducedMotion();

  return (
    <div
      className="relative mx-auto flex w-full max-w-[560px] flex-col gap-5 sm:block sm:h-[520px]"
      role="img"
      aria-label="A sample CV for a junior data analyst, with the skills the job asks for highlighted in the CV."
    >
      {/* CV sheet */}
      <div
        className="w-full -rotate-[1.5deg] sm:absolute sm:left-0 sm:top-0 sm:w-[62%] rounded-sm bg-paper px-6 py-7 font-serif text-[13px] leading-[1.6] shadow-[0_18px_40px_-18px_rgba(22,33,62,0.35)] sm:px-8"
        aria-hidden="true"
      >
        <p className="font-sans text-xl font-bold tracking-tight">Amaka Okafor</p>
        <p className="text-ink/60">Lagos, Nigeria</p>
        <p className="text-ink/60">amaka.okafor@example.com</p>

        <p className="mt-4 font-sans text-xs font-semibold tracking-wide">Summary</p>
        <p>
          Statistics graduate who turns messy sales data into weekly reports a shop owner can act
          on.
        </p>

        <p className="mt-4 font-sans text-xs font-semibold tracking-wide">Experience</p>
        <p className="font-medium">Sales assistant, Campus Mart</p>
        <ul className="mt-1 space-y-1 pl-4">
          <li className="list-disc">
            <del className="text-ink/45">Made weekly sales reports</del>{" "}
            Built weekly <Mark delay={2.0}>Excel dashboards</Mark> for the shop owner.
          </li>
          <li className="list-disc">
            Pulled stock and sales data with <Mark delay={2.3}>SQL</Mark> to flag slow-moving items.
          </li>
          <li className="list-disc">
            Presented monthly results to <Mark delay={2.6}>stakeholders</Mark> and agreed reorder
            levels.
          </li>
        </ul>

        <p className="mt-4 font-sans text-xs font-semibold tracking-wide">Skills</p>
        <p>
          SQL, Excel, <Mark delay={2.9}>Power BI</Mark>, Python
        </p>
      </div>

      {/* Job post */}
      <div
        className="ml-auto w-[80%] rotate-[2.5deg] sm:absolute sm:right-0 sm:top-28 sm:ml-0 sm:w-[40%] rounded-sm bg-slip p-5 text-sm leading-snug shadow-[0_14px_32px_-16px_rgba(22,33,62,0.4)] "
        aria-hidden="true"
      >
        <p className="font-bold tracking-tight">Junior Data Analyst</p>
        <p className="text-ink/60">Lagos or remote</p>
        <p className="mt-3 font-medium">You will need</p>
        <ul className="mt-1 space-y-1">
          <li>
            <Mark delay={0.6}>SQL</Mark>
          </li>
          <li>
            <Mark delay={0.85}>Excel dashboards</Mark>
          </li>
          <li>
            <Mark delay={1.1}>Power BI</Mark>
          </li>
          <li>
            <Mark delay={1.35}>Stakeholder reporting</Mark>
          </li>
        </ul>
      </div>

      <motion.p
        className="text-sm font-medium text-ink/70 sm:absolute sm:bottom-0 sm:left-0"
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduce ? 0 : 3.4, duration: reduce ? 0 : 0.4 }}
      >
        4 of 4 requirements found in this CV
      </motion.p>
    </div>
  );
}