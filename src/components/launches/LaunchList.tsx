"use client";

import { motion } from "framer-motion";
import { LaunchCard } from "./LaunchCard";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import type { Launch } from "@/types/spacex";

interface LaunchListProps {
  launches: Launch[];
  onSelectLaunch: (launch: Launch) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function LaunchList({ launches, onSelectLaunch }: LaunchListProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 p-1 -m-1">
        {launches.map((launch) => (
          <LaunchCard
            key={launch.id}
            launch={launch}
            onClick={() => onSelectLaunch(launch)}
          />
        ))}
      </div>
    );
  }

  return (
    <motion.div
      key={launches[0]?.id ?? "empty"}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 p-1 -m-1"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {launches.map((launch) => (
        <LaunchCard
          key={launch.id}
          launch={launch}
          onClick={() => onSelectLaunch(launch)}
          variants={itemVariants}
        />
      ))}
    </motion.div>
  );
}
