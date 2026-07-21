import {
  Building2,
  Briefcase,
  ClipboardCheck,
  GraduationCap,
  Hammer,
  Home,
  Hospital,
  Landmark,
  Ruler,
  Route,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/data/services";

export const SERVICE_ICONS: Record<Service["icon"], LucideIcon> = {
  home: Home,
  building: Building2,
  landmark: Landmark,
  "graduation-cap": GraduationCap,
  hospital: Hospital,
  road: Route,
  hammer: Hammer,
  "clipboard-check": ClipboardCheck,
  ruler: Ruler,
  briefcase: Briefcase,
};
