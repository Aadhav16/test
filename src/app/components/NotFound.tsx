import { Link } from "react-router";
import { NeonButton } from "./NeonButton";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div
          className="bg-gradient-to-r from-[#8b5cf6] to-[#f59e0c] bg-clip-text text-transparent mb-4"
          style={{ fontSize: "clamp(4rem, 10vw, 8rem)", fontWeight: 700, lineHeight: 1 }}
        >
          404
        </div>
        <h2
          className="text-white mb-3 tracking-tight"
          style={{ fontSize: "24px", fontWeight: 500 }}
        >
          Wrong Vaazhi!
        </h2>
        <p
          className="text-[#9b8bb8] mb-8 tracking-wide max-w-sm mx-auto"
          style={{ fontSize: "15px", fontWeight: 300, lineHeight: 1.7 }}
        >
          Looks like you've taken a detour. Let's get you back on the right path.
        </p>
        <Link to="/">
          <NeonButton variant="primary">Go Home</NeonButton>
        </Link>
      </motion.div>
    </div>
  );
}
