"use client";

import {
  ShieldCheck,
  Medal,
  Scale,
  HandHeart,
  Award,
  GraduationCap,
  Sun,
  Leaf,
  HeartPulse,
} from "lucide-react";
import type { ServiceCellIcon } from "@/lib/service-cells";

const ICON_MAP = {
  ShieldCheck,
  Medal,
  Scale,
  HandHeart,
  Award,
  GraduationCap,
  Sun,
  Leaf,
  HeartPulse,
} as const;

export default function ServiceCellIconView({
  icon,
  className = "w-6 h-6",
}: {
  icon: ServiceCellIcon;
  className?: string;
}) {
  const Icon = ICON_MAP[icon] ?? HandHeart;
  return <Icon className={className} />;
}
