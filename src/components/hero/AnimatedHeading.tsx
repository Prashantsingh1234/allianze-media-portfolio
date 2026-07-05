import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

import { GradientText } from "@/components/ui/GradientText";
import { maskRise, staggerFast } from "@/animations/variants";

type AnimatedHeadingProps = {
  before: string;
  highlight: string;
  after: string;
};

const reducedWord: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4 } },
};

/**
 * Hero headline with a masked line-rise reveal: each word rises from behind a
 * clip mask while its blur resolves, staggered word-by-word. Reduced-motion
 * users get a plain fade. The full phrase is exposed once to screen readers.
 */
export function AnimatedHeading({ after, before, highlight }: AnimatedHeadingProps) {
  const reduce = useReducedMotion();
  const word = reduce ? reducedWord : maskRise;

  const beforeWords = before.split(" ");
  const afterWords = after.split(" ");

  const renderWord = (text: string, key: string) => (
    <span className="hero-word" key={key}>
      <motion.span className="hero-word-inner" variants={word}>
        {text}
      </motion.span>
    </span>
  );

  return (
    <h1 className="hero-title" id="hero-title">
      <span className="sr-only">
        {before} {highlight} {after}
      </span>
      <motion.span aria-hidden variants={staggerFast} initial="hidden" animate="show">
        {beforeWords.map((text, index) => renderWord(text, `b-${text}-${index}`))}
        <span className="hero-word">
          <motion.span className="hero-word-inner" variants={word}>
            <GradientText>{highlight}</GradientText>
          </motion.span>
        </span>
        {afterWords.map((text, index) => renderWord(text, `a-${text}-${index}`))}
      </motion.span>
    </h1>
  );
}
